// main.js: boot. Shot URLs paint once; normal play runs a frame loop
// and wires input, keeping the aria-live status line in step.
import { STAGE_W, STAGE_H } from './config.js';
import { freshState } from './state.js';
import { render } from './render.js';
import { bindInput } from './input.js';
import { shotParam, stageShot, paintShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
canvas.width = STAGE_W;
canvas.height = STAGE_H;
const ctx = canvas.getContext('2d');

const shot = shotParam();
if (shot !== null) {
  const state = stageShot(shot);
  paintShot(ctx, state);
} else {
  const state = freshState();
  const announce = () => {
    status.textContent = state.dialogue.speaker + ': ' + state.dialogue.text;
  };
  announce();
  bindInput(canvas, state, announce);
  const frame = (timeMs) => {
    render(ctx, state, timeMs);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
