import { createStageController, type Stage } from './stage-controller';
import type { JourneyPlayback } from '../data/journey-map';

interface TrackStage extends Stage { track: string; regions: string[] }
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
    const tracks = [...root.querySelectorAll<HTMLButtonElement>('[data-track-select]')];
    root.querySelector('.jm-stations')!.setAttribute('role', 'tablist');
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
      playLabel: 'Play journey', arrowKeys: true, selectDuringPlayback: true,
      playbackSequence: id => {
        const track = byId.get(id ?? '')?.track;
        return ordered(playback.tracks?.find(item => item.id === track)?.order ?? playback.order);
      },
      sequence: id => {
        const track = stages.find(stage => stage.id === id)?.track ?? stages[0]?.track;
        return stages.filter(stage => stage.track === track);
      },
      render: (activeId, selectedId) => {
        markers.forEach(marker => {
          const selected = marker.dataset.segment === selectedId;
          marker.classList.toggle('is-active', marker.dataset.segment === activeId);
          marker.setAttribute('aria-selected', String(selected));
          marker.tabIndex = selected ? 0 : -1;
        });
        panels.forEach(panel => { panel.hidden = panel.dataset.stationPanel !== activeId; });
        const highlighted = new Set(byId.get(activeId ?? '')?.regions ?? []);
        regions.forEach(region => region.classList.toggle('is-active', highlighted.has(region.dataset.region!)));
        const track = stages.find(stage => stage.id === selectedId)?.track;
        tracks.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.trackSelect === track)));
      },
    });
    tracks.forEach(button => button.addEventListener('click', () => {
      const first = stages.find(stage => stage.track === button.dataset.trackSelect);
      if (first) controller.select(first.id, true);
    }));
    root.querySelector<HTMLElement>('.jm-controls')!.hidden = false;
    root.dataset.stageReady = 'true';
  });
}
