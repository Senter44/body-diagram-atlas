/** Shared interaction/playback engine. Rendering stays with each diagram adapter. */
import type { PlaybackMode } from '../data/journey-map';
export interface Stage {
  id: string;
  label: string;
  description: string;
}

type StageElement = HTMLElement | SVGElement;
interface Options {
  stages: Stage[];
  elements: StageElement[];
  initialId: string | null;
  cycleMs: number;
  playLabel: string | (() => string);
  render: (active: string | null, selected: string | null) => void;
  previewOnHover?: boolean;
  selectDuringPlayback?: boolean;
  arrowKeys?: boolean;
  sequence?: (selected: string | null) => Stage[];
  playbackSequence?: (selected: string | null) => Stage[];
  playback?: PlaybackMode;
  /** Independent tracks reset within their own spatial sequence. */
  resetId?: (selected: string | null) => string;
}

export function createStageController(root: HTMLElement, options: Options) {
  const { stages, elements, initialId, cycleMs, playLabel, render } = options;
  const byId = new Map(stages.map(stage => [stage.id, stage]));
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const status = root.querySelector<HTMLElement>('[data-stage-status]')!;
  const playButton = root.querySelector<HTMLButtonElement>('[data-action="play"]');
  const playText = playButton?.querySelector<HTMLElement>('.play-label');
  const playIcon = playButton?.querySelector<HTMLElement>('.play-icon');
  const playbackNote = root.querySelector<HTMLElement>('[data-playback-note]');
  const playback = options.playback ?? 'repeat';
  let selectedId = initialId;
  let activeId = initialId;
  let timer: number | null = null;
  let sequence = stages;
  let playIndex = 0;
  const label = () => typeof playLabel === 'function' ? playLabel() : playLabel;

  const paint = (id: string | null) => {
    activeId = id || initialId;
    render(activeId, selectedId);
  };
  const stop = () => {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    if (playIcon) playIcon.textContent = '▶';
    if (playText) playText.textContent = label();
    playButton?.setAttribute('aria-label', label());
    playButton?.setAttribute('aria-pressed', 'false');
    playButton?.classList.remove('is-playing');
    if (playbackNote) playbackNote.hidden = true;
  };
  const select = (id: string, announce = false) => {
    const stage = byId.get(id);
    if (!stage) return;
    stop();
    selectedId = id;
    paint(id);
    if (announce) status.textContent = `${stage.label}. ${stage.description}`;
  };

  elements.forEach(element => {
    const id = element.dataset.segment!;
    if (!byId.has(id)) return;
    element.addEventListener('keydown', (rawEvent: Event) => {
      const event = rawEvent as KeyboardEvent;
      // Buttons already synthesize click for Enter/Space. SVG groups and links need Space.
      if ((event.key === 'Enter' || event.key === ' ') && element.tagName.toLowerCase() !== 'button') {
        event.preventDefault();
        select(id, true);
      }
      if (!options.arrowKeys || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const items = options.sequence?.(id) ?? stages;
      const index = items.findIndex(stage => stage.id === id);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1
        : (index + (['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1) + items.length) % items.length;
      const target = elements.find(el => el.dataset.segment === items[next]?.id);
      target?.focus();
      if (items[next]) select(items[next].id, true);
    });
    // Never preview from touch: synthetic mouse events can otherwise move a tap target.
    element.addEventListener('pointerenter', (event: Event) => {
      if (options.previewOnHover && (event as PointerEvent).pointerType === 'mouse' && timer === null) paint(id);
    });
    element.addEventListener('pointerleave', (event: Event) => {
      if (options.previewOnHover && (event as PointerEvent).pointerType === 'mouse' && timer === null) paint(selectedId);
    });
    element.addEventListener('click', event => {
      if (element.tagName.toLowerCase() === 'a') event.preventDefault();
      select(id, true);
    });
    element.addEventListener('focus', () => select(id));
  });

  if (playButton) playButton.disabled = stages.length === 0 || playback === 'select-only';
  playButton?.addEventListener('click', () => {
    if (playback === 'select-only') return;
    if (timer !== null) { stop(); paint(selectedId); return; }
    sequence = options.playbackSequence?.(selectedId) ?? options.sequence?.(selectedId) ?? stages;
    if (!sequence.length) return;
    if (motion.matches) { select(sequence[0].id, true); return; }
    playIndex = 0;
    selectedId = options.selectDuringPlayback ? sequence[0].id : null;
    status.textContent = '';
    if (playIcon) playIcon.textContent = '■';
    if (playText) playText.textContent = 'Stop';
    playButton.setAttribute('aria-label', 'Stop animation');
    playButton.setAttribute('aria-pressed', 'true');
    playButton.classList.add('is-playing');
    if (playbackNote) playbackNote.hidden = false;
    paint(sequence[0].id);
    timer = window.setInterval(() => {
      if (playback === 'play-once' && playIndex === sequence.length - 1) { stop(); return; }
      playIndex = (playIndex + 1) % sequence.length;
      if (options.selectDuringPlayback) selectedId = sequence[playIndex].id;
      paint(sequence[playIndex].id);
    }, cycleMs / sequence.length);
  });
  root.querySelector('[data-action="reset"]')!.addEventListener('click', () => {
    stop();
    selectedId = options.resetId?.(selectedId) ?? initialId;
    paint(selectedId);
    status.textContent = 'Highlight reset.';
  });
  motion.addEventListener('change', () => {
    if (motion.matches && timer !== null && activeId) {
      select(activeId);
      status.textContent = 'Animation stopped because reduced motion is enabled.';
    }
  });
  paint(initialId);
  window.addEventListener('pagehide', stop);
  return { select, stop };
}
