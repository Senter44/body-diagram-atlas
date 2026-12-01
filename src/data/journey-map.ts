export type PlaybackMode = 'select-only' | 'play-once' | 'repeat';

/** Content identity, anatomy highlights and sequence are intentionally independent. */
export interface JourneyStation {
  id: string;
  /** Immutable JSON step IDs represented by this station. */
  stepIds: string[];
  /** Page-local teaching step, required when no JSON step is represented. */
  mechanismId?: string;
  /** Several stations may highlight one region; one station may highlight several. */
  regions: string[];
  /** Checked ScaleLocator view; process order is independent of magnification order. */
  scaleId?: string;
  num: string;
  title: string;
  body: string;
  tags: string[];
  info: { label: string; value: string }[];
  track?: string;
  /** Schematic positions on a shared 0–100 axis, never measured day values. */
  timeBand?: { start: number; end: number };
  location?: string;
  name: string;
  action: string;
  mechanism: string;
  labels: string[];
  /** Spatial tours can distinguish depth layers from structures within them. */
  kind?: 'layer' | 'structure';
  links?: { href: string; label: string }[];
  references?: { label: string; url?: string; note?: string }[];
  /** Marker coordinates are percentages of the artwork viewBox. */
  x: number;
  y: number;
  labelX: number;
  labelY?: number;
  labelSide?: 'left' | 'right';
}

export interface JourneyTimeAxis {
  label: string;
  startLabel: string;
  endLabel: string;
}

/** Each track supplies its own ordered station IDs; no order is inferred from regions. */
export interface JourneyPlayback {
  mode: PlaybackMode;
  order: string[];
  /** Complete one circuit and return to its first station, then stop. */
  closeLoop?: boolean;
  tracks?: { id: string; label: string; order: string[] }[];
  /** Complete paths may share stations at a fork/rejoin; unlike independent tracks. */
  branches?: { id: string; label: string; order: string[] }[];
  initialBranch?: string;
}

export interface JourneyLegendItem {
  label: string;
  color: string;
  style?: 'solid' | 'dashed' | 'dotted';
  width?: number;
  end?: 'inhibition';
}
