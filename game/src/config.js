// config.js: every fixed number and colour the game uses, in one place.
// Canvas is a fixed 1280 by 720 stage; CSS scales it to the window.
export const STAGE_W = 1280;
export const STAGE_H = 720;

// Scene, dialogue bar and inventory strip, stacked top to bottom.
export const SCENE_H = 560;
export const DIALOGUE_Y = 568;
export const DIALOGUE_H = 64;
export const INVENTORY_Y = 640;
export const INVENTORY_H = 72;

// Hotspot rectangles in stage coordinates, and the label hover shows.
export const HOTSPOTS = {
  key: { x: 258, y: 168, w: 84, h: 96, label: 'Brass key' },
  chest: { x: 632, y: 432, w: 204, h: 124, label: 'Sea chest' },
  lamp: { x: 984, y: 112, w: 138, h: 86, label: 'Lighthouse lamp' },
  cat: { x: 162, y: 462, w: 124, h: 96, label: 'Harbour cat' },
};

// Inventory slots in stage coordinates.
export const SLOTS = [
  { id: 'key', x: 36, y: 648, w: 84, h: 56 },
  { id: 'oil', x: 132, y: 648, w: 84, h: 56 },
];

// Fixed star positions in the window sky, so the scene is deterministic.
export const STARS = [
  [905, 90], [945, 70], [1010, 82], [1140, 72], [1190, 110],
  [920, 140], [1180, 160], [970, 105], [1085, 95], [1120, 130],
];

export const COLORS = {
  wall: '#4a3630',
  wallDark: '#2e211d',
  floor: '#5a3d28',
  floorDark: '#3c2818',
  sea: '#1d3a4a',
  skyDuskTop: '#2b2140',
  skyDuskLow: '#c96f3a',
  skyLitTop: '#3d4a6b',
  skyLitLow: '#e8a558',
  beam: 'rgba(255, 214, 120, 0.55)',
  lampGlassDark: '#26303a',
  lampGlassLit: '#ffd76e',
  brass: '#d8a93c',
  brassDark: '#8a6a20',
  dialogueBg: 'rgba(16, 12, 10, 0.92)',
  dialogueBorder: '#8a6a20',
  inventoryBg: '#171210',
  accent: '#b5e61d',
  text: '#f2e8d5',
  textDim: '#c9b896',
};
