import { createStageController, type Stage } from './stage-controller';

interface Segment extends Stage { color?: string; readoutLabel: string }
interface Config {
  segments: Segment[];
  cycleMs: number;
  playLabel: string;
  mode: 'states' | 'regions';
  stateTrace: boolean;
}

export function initSyncedDiagrams() {
  document.querySelectorAll<HTMLElement>('[data-synced-config]').forEach(root => {
    if (root.dataset.stageReady) return;
    const { segments, cycleMs, playLabel, mode, stateTrace }: Config = JSON.parse(root.dataset.syncedConfig!);
    const elements = [...root.querySelectorAll<HTMLElement | SVGElement>('[data-segment]')];
    root.querySelectorAll<SVGElement>('.sd-svg-host [data-segment] :is(path,rect,circle,ellipse,line,polyline,polygon)').forEach(shape => {
      shape.style.setProperty('--base-opacity', getComputedStyle(shape).opacity);
    });
    const byId = new Map(segments.map((segment, index) => [segment.id, { ...segment, index }]));
    const readout = root.querySelector<HTMLElement>('.sd-readout')!;
    const badge = root.querySelector<HTMLElement>('.sd-readout-badge')!;
    const label = root.querySelector<HTMLElement>('.sd-readout-label')!;
    const description = root.querySelector<HTMLElement>('.sd-readout-desc')!;
    const initialId = mode === 'states' ? segments[0]?.id ?? null : null;

    root.querySelectorAll('.sd-svg-host svg').forEach(svg => {
      svg.setAttribute('role', 'group');
      if (!svg.hasAttribute('aria-label') && !svg.hasAttribute('aria-labelledby')) {
        svg.setAttribute('aria-label', `${svg.closest('.sd-panel')!.querySelector('.sd-panel-label')!.textContent} segments`);
      }
    });
    elements.forEach(element => {
      const segment = byId.get(element.dataset.segment!);
      if (!segment) return;
      element.setAttribute('aria-label', `${segment.index + 1}. ${segment.readoutLabel}`);
      element.setAttribute('aria-describedby', `${root.id}-segment-${segment.index}`);
      if (element.tagName.toLowerCase() !== 'button') {
        element.setAttribute('tabindex', '0');
        element.setAttribute('role', 'button');
        element.setAttribute('aria-pressed', 'false');
      }
      if (segment.color) element.style.setProperty('--seg-color', segment.color);
    });

    createStageController(root, {
      stages: segments, elements, initialId, cycleMs, playLabel, previewOnHover: true,
      render: (segmentId, selectedId) => {
        const segment = segmentId ? byId.get(segmentId) : undefined;
        root.classList.toggle('has-active', Boolean(segment));
        elements.forEach(element => {
          element.classList.toggle('is-active', element.dataset.segment === segmentId);
          element.setAttribute('aria-pressed', String(element.dataset.segment === selectedId));
          if (mode === 'states' && (element.closest('.sd-anatomy') || (stateTrace && element.closest('.sd-trace')))) {
            const hidden = element.dataset.segment !== segmentId;
            element.style.display = hidden ? 'none' : '';
            element.setAttribute('aria-hidden', String(hidden));
            element.setAttribute('tabindex', hidden ? '-1' : '0');
          }
        });
        readout.classList.toggle('is-filled', Boolean(segment));
        if (segment) {
          readout.style.setProperty('--seg-color', segment.color || 'var(--accent)');
          badge.textContent = String(segment.index + 1);
          label.textContent = segment.readoutLabel;
          description.textContent = segment.description;
        } else {
          readout.style.removeProperty('--seg-color');
          badge.textContent = '?';
          label.textContent = "What's happening";
          description.textContent = readout.dataset.defaultHint!;
        }
      },
    });
    root.dataset.stageReady = 'true';
  });
}
