// The core data model every part of opendemo speaks.

export type Hotspot = {
  x: number; // percent across the frame
  y: number; // percent down the frame
  label?: string;
};

export type BlurRegion = {
  x: number;
  y: number;
  w: number;
  h: number;
  auto?: boolean; // set by AI PII detection
};

export type Step = {
  id: string;
  title: string;
  image?: string; // captured frame URL
  html?: string; // captured DOM snapshot for live text editing
  chapter?: string;
  hotspots: Hotspot[];
  blurs: BlurRegion[];
  next?: string; // step id override for branching
  choices?: { label: string; to: string }[]; // branching buttons
};

export type Demo = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  steps: Step[];
  branding: boolean; // false when the cloud plan removes it
  leadCapture?: { atStep: number; fields: string[] };
};

export function emptyDemo(title: string): Demo {
  const now = new Date().toISOString();
  return {
    id: `demo_${Math.random().toString(36).slice(2, 10)}`,
    title,
    createdAt: now,
    updatedAt: now,
    steps: [],
    branding: true,
  };
}

export function newStep(title: string): Step {
  return {
    id: `step_${Math.random().toString(36).slice(2, 10)}`,
    title,
    hotspots: [],
    blurs: [],
  };
}
