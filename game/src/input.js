// input.js: mouse, touch and keyboard input. Converts screen points to
// stage points, tracks hover, and routes clicks to world.js.
import { STAGE_W, STAGE_H, HOTSPOTS, SLOTS } from './config.js';
import { clickHotspot, clickInventory, useSelectedOn } from './world.js';

function toStage(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (clientX - rect.left) * (STAGE_W / rect.width),
    y: (clientY - rect.top) * (STAGE_H / rect.height),
  };
}

function hitHotspot(p) {
  for (const id of Object.keys(HOTSPOTS)) {
    const r = HOTSPOTS[id];
    if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) return id;
  }
  return null;
}

function hitSlot(state, p) {
  for (const slot of SLOTS) {
    const owned = slot.id === 'key' ? state.hasKey : state.hasOil;
    if (!owned) continue;
    if (p.x >= slot.x && p.x <= slot.x + slot.w && p.y >= slot.y && p.y <= slot.y + slot.h) return slot.id;
  }
  return null;
}

export function bindInput(canvas, state, onAction) {
  canvas.addEventListener('pointermove', (e) => {
    const p = toStage(canvas, e.clientX, e.clientY);
    state.mouse = p;
    state.hover = hitHotspot(p);
    canvas.style.cursor = state.hover || hitSlot(state, p) ? 'pointer' : 'default';
  });
  canvas.addEventListener('pointerleave', () => {
    state.hover = null;
    canvas.style.cursor = 'default';
  });
  canvas.addEventListener('pointerdown', (e) => {
    const p = toStage(canvas, e.clientX, e.clientY);
    state.pulse = { x: p.x, y: p.y, at: performance.now() };
    const slot = hitSlot(state, p);
    if (slot) {
      clickInventory(state, slot);
      onAction();
      return;
    }
    const hotspot = hitHotspot(p);
    if (hotspot) {
      if (state.selected) useSelectedOn(state, state.selected, hotspot);
      else clickHotspot(state, hotspot);
      onAction();
    }
  });
  // Keyboard play: 1-4 use the room's hotspots, I cycles inventory selection.
  canvas.addEventListener('keydown', (e) => {
    const order = ['key', 'chest', 'lamp', 'cat'];
    const index = ['1', '2', '3', '4'].indexOf(e.key);
    if (index >= 0) {
      const id = order[index];
      state.pulse = { x: HOTSPOTS[id].x + HOTSPOTS[id].w / 2, y: HOTSPOTS[id].y + HOTSPOTS[id].h / 2, at: performance.now() };
      if (state.selected) useSelectedOn(state, state.selected, id);
      else clickHotspot(state, id);
      onAction();
      return;
    }
    if (e.key === 'i' || e.key === 'I') {
      const owned = SLOTS.filter((s) => (s.id === 'key' ? state.hasKey : state.hasOil)).map((s) => s.id);
      if (owned.length === 0) return;
      const next = state.selected === null ? owned[0] : owned[(owned.indexOf(state.selected) + 1) % owned.length];
      clickInventory(state, next);
      onAction();
    }
  });
}
