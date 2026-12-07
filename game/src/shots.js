// shots.js: stages the game for screenshots. A ?shot=1..4 URL puts the
// game into a fixed state, paints once synchronously, then sets
// window.__shotReady so the capture rig knows the frame is done.
import { freshState } from './state.js';
import { say, catLine } from './dialogue.js';
import { render } from './render.js';

// Returns the shot number from the URL, or null for normal play.
export function shotParam() {
  const n = Number(new URLSearchParams(window.location.search).get('shot'));
  return n >= 1 && n <= 4 ? n : null;
}

export function stageShot(n) {
  const state = freshState();
  state.shotMode = true;
  if (n === 1) {
    // Opening scene: Mara, all hotspots, opening line, empty inventory.
  } else if (n === 2) {
    // Dialogue with the cat: key already picked up, cat clicked once.
    state.hasKey = true;
    state.catClicks = 1;
    say(state, 'Cat', catLine(state));
  } else if (n === 3) {
    // Chest open, oil can in the inventory.
    state.hasKey = true;
    state.chestOpen = true;
    state.hasOil = true;
    say(state, 'Mara', 'The key turns. Inside, wrapped in sailcloth: an oil can, still half full.');
  } else if (n === 4) {
    // Lamp lit: beam, bright sky, win line.
    state.hasKey = true;
    state.chestOpen = true;
    state.hasOil = true;
    state.lampLit = true;
    say(state, 'Mara', 'The lamp is lit. Out there on the black water, the ship will see us home.');
  }
  return state;
}

// Paint the staged state once and signal readiness.
export function paintShot(ctx, state) {
  render(ctx, state, 0);
  window.__shotReady = true;
}
