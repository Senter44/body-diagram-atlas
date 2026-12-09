import { createStageController, type Stage } from './stage-controller';
import type { JourneyPlayback } from '../data/journey-map';

interface TrackStage extends Stage { track: string; regions: string[]; scaleId?: string }
export function initJourneyMaps() {
  document.querySelectorAll<HTMLElement>('[data-journey-config]').forEach(root => {
    if (root.dataset.stageReady) return;
    const { stages, cycleMs, initialStation, playback }: {
      stages: TrackStage[]; cycleMs: number; initialStation: string; playback: JourneyPlayback;
    } = JSON.parse(root.dataset.journeyConfig!);
    const byId = new Map(stages.map(stage => [stage.id, stage]));
    const ordered = (ids: string[]) => ids.map(id => byId.get(id)!);
    const markers = [...root.querySelectorAll<HTMLAnchorElement>('[data-segment]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[data-station-panel]')];
    const regions = [...root.querySelectorAll<SVGElement>('[data-region]')];
    const scaleViews = [...root.querySelectorAll<HTMLElement>('[data-scale-view]')];
    const tracks = [...root.querySelectorAll<HTMLButtonElement>('[data-track-select]')];
    let activeTrack = stages.find(stage => stage.id === initialStation)?.track;
    const branches = playback.branches ?? [];
    let branch = branches.find(item => item.id === playback.initialBranch) ?? branches[0];
    const branchButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-branch-select]')];
    const playLabel = () => branch ? `Play ${branch.label.toLowerCase()}`
      : playback.tracks?.length ? `Play ${playback.tracks.find(track => track.id === activeTrack)!.label.toLowerCase()}` : 'Play journey';
    root.querySelectorAll('.jm-stations').forEach(list => list.setAttribute('role', 'tablist'));
    markers.forEach(marker => {
      marker.setAttribute('role', 'tab');
      marker.setAttribute('aria-controls', `${root.id}-panel-${marker.dataset.segment}`);
    });
    panels.forEach(panel => {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', `${root.id}-marker-${panel.dataset.stationPanel}`);
      panel.tabIndex = 0;
    });
    const controller = createStageController(root, {
      stages, elements: markers, initialId: initialStation, cycleMs, playback: playback.mode,
      playLabel, arrowKeys: true, selectDuringPlayback: true,
      resetId: playback.tracks?.length ? id => stages.find(stage => stage.track === byId.get(id ?? '')?.track)!.id : undefined,
      playbackSequence: id => {
        if (branch) return ordered(branch.order);
        if (playback.closeLoop) return ordered([...playback.order, playback.order[0]]);
        const track = byId.get(id ?? '')?.track;
        return ordered(playback.tracks?.find(item => item.id === track)?.order ?? playback.order);
      },
      sequence: id => {
        if (branch) return ordered(branch.order);
        const track = stages.find(stage => stage.id === id)?.track ?? stages[0]?.track;
        return stages.filter(stage => stage.track === track);
      },
      render: (activeId, selectedId) => {
        activeTrack = byId.get(selectedId ?? '')?.track;
        if (playback.tracks?.length) {
          root.dataset.activeTrack = activeTrack;
          const play = root.querySelector<HTMLButtonElement>('[data-action="play"]');
          if (play && play.getAttribute('aria-pressed') !== 'true') {
            play.setAttribute('aria-label', playLabel());
            play.querySelector('.play-label')!.textContent = playLabel();
          }
        }
        // Clicking an exclusive station chooses its path; shared stations retain it.
        if (branch && selectedId && !branch.order.includes(selectedId)) {
          branch = branches.find(item => item.order.includes(selectedId))!;
        }
        if (branch) {
          root.dataset.activeBranch = branch.id;
          branchButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.branchSelect === branch.id)));
          root.querySelectorAll<SVGElement>('[data-branch-path]').forEach(path => {
            path.classList.toggle('is-branch-selected', path.dataset.branchPath!.split(' ').includes(branch.id));
          });
          const play = root.querySelector<HTMLButtonElement>('[data-action="play"]');
          if (play && play.getAttribute('aria-pressed') !== 'true') {
            play.setAttribute('aria-label', playLabel());
            play.querySelector('.play-label')!.textContent = playLabel();
          }
        }
        markers.forEach(marker => {
          const selected = marker.dataset.segment === selectedId;
          marker.classList.toggle('is-active', marker.dataset.segment === activeId);
          marker.setAttribute('aria-selected', String(selected));
          marker.tabIndex = selected ? 0 : -1;
        });
        panels.forEach(panel => { panel.hidden = panel.dataset.stationPanel !== activeId; });
        const highlighted = new Set(byId.get(activeId ?? '')?.regions ?? []);
        regions.forEach(region => region.classList.toggle('is-active', highlighted.has(region.dataset.region!)));
        root.querySelectorAll<HTMLElement>('[data-time-band]').forEach(band => band.classList.toggle('is-active', band.dataset.timeBand === activeId));
        scaleViews.forEach(view => {
          if (view.dataset.scaleView === byId.get(activeId ?? '')?.scaleId) view.setAttribute('aria-current', 'location');
          else view.removeAttribute('aria-current');
        });
        const track = stages.find(stage => stage.id === selectedId)?.track;
        tracks.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.trackSelect === track)));
      },
    });
    tracks.forEach((button, index) => {
      button.addEventListener('click', () => {
        const first = stages.find(stage => stage.track === button.dataset.trackSelect);
        if (first) controller.select(first.id, true);
      });
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? tracks.length - 1
          : (index + (event.key === 'ArrowLeft' ? -1 : 1) + tracks.length) % tracks.length;
        tracks[next].focus(); tracks[next].click();
      });
    });
    branchButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        branch = branches.find(item => item.id === button.dataset.branchSelect)!;
        controller.select(branch.order[0], true);
      });
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? branchButtons.length - 1
          : (index + (event.key === 'ArrowLeft' ? -1 : 1) + branchButtons.length) % branchButtons.length;
        branchButtons[next].focus();
        branchButtons[next].click();
      });
    });
    wireStackedDetails(markers, panels);
    root.querySelector<HTMLElement>('.jm-controls')!.hidden = false;
    root.dataset.stageReady = 'true';
  });
}

/** Matches the .jm-layout breakpoint where the details stack below the map. */
const STACKED_LAYOUT = '(max-width: 800px)';
/** Details whose top is already in the upper part of the screen are left where they are. */
const IN_VIEW_FRACTION = 0.55;

/**
 * On phones the map is taller than the screen, so a tapped station's details
 * start off-screen. Bring them into view on tap, and let the card's
 * "Back to map" link return to the station that was tapped.
 */
function wireStackedDetails(markers: HTMLElement[], panels: HTMLElement[]) {
  const stacked = window.matchMedia(STACKED_LAYOUT);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const behavior = (): ScrollBehavior => reduce.matches ? 'auto' : 'smooth';
  const panelFor = (id?: string) => panels.find(panel => panel.dataset.stationPanel === id);
  markers.forEach(marker => marker.addEventListener('click', event => {
    // Pointer taps only (detail > 0): keyboard and scripted selection keep the reader's place.
    if (!stacked.matches || event.detail === 0) return;
    const panel = panelFor(marker.dataset.segment);
    if (!panel || panel.hidden) return;
    const top = panel.getBoundingClientRect().top;
    if (top >= 0 && top < window.innerHeight * IN_VIEW_FRACTION) return;
    panel.scrollIntoView({ block: 'start', behavior: behavior() });
  }));
  panels.forEach(panel => {
    panel.querySelector<HTMLAnchorElement>('[data-back-to-map]')?.addEventListener('click', event => {
      const marker = markers.find(item => item.dataset.segment === panel.dataset.stationPanel);
      if (!marker) return;
      event.preventDefault();
      marker.scrollIntoView({ block: 'center', behavior: behavior() });
      marker.focus({ preventScroll: true });
    });
  });
}
