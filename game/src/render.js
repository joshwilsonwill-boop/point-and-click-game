// render.js: paints the whole stage on one canvas. Every shape is drawn
// by this file, so the game needs no image files at all.
import { STAGE_W, STAGE_H, SCENE_H, DIALOGUE_Y, DIALOGUE_H, INVENTORY_Y, INVENTORY_H, HOTSPOTS, SLOTS, STARS, COLORS } from './config.js';
import { ITEM_NAMES } from './world.js';

const LAMP_X = 1053; // beam origin: centre of the lamp glass
const LAMP_Y = 154;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : line + ' ' + word;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines.slice(0, 2);
}

function drawWallAndFloor(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, COLORS.wall);
  g.addColorStop(1, COLORS.wallDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE_W, SCENE_H);
  // Floor boards.
  ctx.fillStyle = COLORS.floor;
  ctx.fillRect(0, 470, STAGE_W, SCENE_H - 470);
  ctx.fillStyle = COLORS.floorDark;
  for (let y = 486; y < SCENE_H; y += 22) ctx.fillRect(0, y, STAGE_W, 3);
  // Rug under Mara and the chest.
  ctx.fillStyle = '#6b3a2e';
  ctx.beginPath();
  ctx.ellipse(560, 540, 330, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#a86a3f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(560, 540, 300, 16, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawDoor(ctx) {
  ctx.fillStyle = '#1d130d';
  ctx.fillRect(48, 150, 160, 410);
  ctx.strokeStyle = '#7a5a34';
  ctx.lineWidth = 6;
  ctx.strokeRect(48, 150, 160, 410);
  ctx.fillStyle = '#2c1f14';
  ctx.fillRect(62, 166, 132, 394);
  ctx.strokeStyle = '#7a5a34';
  ctx.lineWidth = 3;
  ctx.strokeRect(96, 210, 64, 170);
  ctx.strokeRect(96, 410, 64, 120);
  ctx.fillStyle = COLORS.brass;
  ctx.beginPath();
  ctx.arc(178, 380, 7, 0, Math.PI * 2);
  ctx.fill();
}

function drawKeyOnHook(ctx, state) {
  // Hook on the wall.
  ctx.strokeStyle = '#1a1210';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(300, 168);
  ctx.lineTo(300, 190);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(300, 196, 8, 0, Math.PI * 1.5);
  ctx.stroke();
  if (state.hasKey) return;
  drawKey(ctx, 300, 210, 1);
}

// A brass key, drawn at (x, y) with a scale factor.
export function drawKey(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = COLORS.brass;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(0, 52);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 40);
  ctx.lineTo(14, 40);
  ctx.moveTo(0, 52);
  ctx.lineTo(12, 52);
  ctx.stroke();
  ctx.restore();
}

// A small oil can, drawn at (x, y) with a scale factor.
export function drawOilCan(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#3f6b4f';
  roundRect(ctx, -16, -8, 34, 30, 5);
  ctx.fill();
  ctx.strokeStyle = COLORS.brassDark;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#2c4a36';
  ctx.fillRect(-12, -16, 12, 9);
  ctx.strokeStyle = COLORS.brass;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(18, -2);
  ctx.lineTo(34, -20);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-20, 6, 8, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.restore();
}

function drawChest(ctx, state) {
  const { x, y, w, h } = HOTSPOTS.chest;
  ctx.fillStyle = '#4a2f1a';
  roundRect(ctx, x, y + 22, w, h - 22, 8);
  ctx.fill();
  ctx.strokeStyle = '#2c1a0c';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Metal bands.
  ctx.fillStyle = '#6b6f75';
  ctx.fillRect(x + 26, y + 22, 12, h - 22);
  ctx.fillRect(x + w - 38, y + 22, 12, h - 22);
  // Lid: shut, or swung open.
  ctx.fillStyle = '#5d3a20';
  if (!state.chestOpen) {
    roundRect(ctx, x - 4, y, w + 8, 34, 10);
    ctx.fill();
    ctx.strokeStyle = '#2c1a0c';
    ctx.stroke();
    ctx.fillStyle = COLORS.brass;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 34, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a2408';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 34, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Lid swung open on its back hinge, so its near edge stays attached.
    ctx.save();
    ctx.translate(x + 4, y + 8);
    ctx.rotate(-0.85);
    roundRect(ctx, 0, -30, w, 30, 8);
    ctx.fill();
    ctx.restore();
    // Dark interior with sailcloth.
    ctx.fillStyle = '#120c08';
    ctx.fillRect(x + 8, y + 26, w - 16, 22);
    ctx.fillStyle = '#c9b896';
    ctx.beginPath();
    ctx.moveTo(x + 30, y + 46);
    ctx.quadraticCurveTo(x + w / 2, y + 30, x + w - 30, y + 46);
    ctx.quadraticCurveTo(x + w / 2, y + 54, x + 30, y + 46);
    ctx.fill();
  }
}

function drawMara(ctx) {
  const cx = 470;
  // Skirt.
  ctx.fillStyle = '#2e5f6b';
  ctx.beginPath();
  ctx.moveTo(cx - 34, 380);
  ctx.lineTo(cx + 34, 380);
  ctx.lineTo(cx + 62, 552);
  ctx.lineTo(cx - 62, 552);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#234650';
  ctx.fillRect(cx - 62, 540, 124, 12);
  // Boots.
  ctx.fillStyle = '#241a12';
  ctx.fillRect(cx - 40, 548, 30, 10);
  ctx.fillRect(cx + 12, 548, 30, 10);
  // Bodice and shawl.
  ctx.fillStyle = '#7a3b2e';
  ctx.beginPath();
  ctx.moveTo(cx - 34, 380);
  ctx.lineTo(cx + 34, 380);
  ctx.lineTo(cx + 26, 300);
  ctx.lineTo(cx - 26, 300);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c96f3a';
  ctx.beginPath();
  ctx.moveTo(cx - 30, 306);
  ctx.lineTo(cx + 30, 306);
  ctx.lineTo(cx + 18, 340);
  ctx.lineTo(cx - 18, 340);
  ctx.closePath();
  ctx.fill();
  // Arms.
  ctx.strokeStyle = '#7a3b2e';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(cx - 26, 312);
  ctx.lineTo(cx - 52, 372);
  ctx.moveTo(cx + 26, 312);
  ctx.lineTo(cx + 46, 368);
  ctx.stroke();
  // Head, hair, bun.
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(cx, 268, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c1a10';
  ctx.beginPath();
  ctx.arc(cx, 258, 25, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, 238, 12, 0, Math.PI * 2);
  ctx.fill();
  // Face.
  ctx.fillStyle = '#1a1210';
  ctx.beginPath();
  ctx.arc(cx - 9, 268, 2.5, 0, Math.PI * 2);
  ctx.arc(cx + 9, 268, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a4a34';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, 276, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

function drawCat(ctx, state) {
  const x = 222;
  const y = 548;
  ctx.fillStyle = '#c97e2e';
  // Tail, curled around the body.
  ctx.strokeStyle = '#c97e2e';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x + 34, y - 6);
  ctx.quadraticCurveTo(x + 62, y - 4, x + 58, y - 30);
  ctx.stroke();
  // Body.
  ctx.beginPath();
  ctx.ellipse(x, y - 26, 34, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head and ears.
  ctx.beginPath();
  ctx.arc(x + 2, y - 62, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 76);
  ctx.lineTo(x - 18, y - 94);
  ctx.lineTo(x - 2, y - 80);
  ctx.moveTo(x + 16, y - 76);
  ctx.lineTo(x + 22, y - 94);
  ctx.lineTo(x + 6, y - 80);
  ctx.fill();
  // Face.
  ctx.fillStyle = '#1a1210';
  ctx.beginPath();
  ctx.arc(x - 5, y - 64, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 9, y - 64, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a3b1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 2, y - 58);
  ctx.lineTo(x + 2, y - 54);
  ctx.stroke();
  // Tabby stripes.
  ctx.strokeStyle = '#8a5a1a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 20, y - 40);
  ctx.lineTo(x + 20, y - 40);
  ctx.moveTo(x - 24, y - 28);
  ctx.lineTo(x + 24, y - 28);
  ctx.stroke();
  // Speech bubble while the cat is talking.
  if (state.dialogue.speaker === 'Cat') {
    ctx.fillStyle = '#f2e8d5';
    roundRect(ctx, x - 10, y - 150, 92, 34, 10);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 6, y - 116);
    ctx.lineTo(x + 16, y - 100);
    ctx.lineTo(x + 18, y - 116);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#241a12';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Mrrp.', x + 36, y - 127);
    ctx.textAlign = 'left';
  }
}

function drawWindow(ctx, state, timeMs) {
  const x = 880, y = 40, w = 352, h = 430;
  // Sky.
  const top = state.lampLit ? COLORS.skyLitTop : COLORS.skyDuskTop;
  const low = state.lampLit ? COLORS.skyLitLow : COLORS.skyDuskLow;
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, low);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + 60);
  ctx.quadraticCurveTo(x + w / 2, y - 40, x + w, y + 60);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = g;
  ctx.fillRect(x, y - 40, w, h + 40);
  // Stars, fading once the lamp is lit.
  ctx.fillStyle = state.lampLit ? 'rgba(242, 232, 213, 0.25)' : 'rgba(242, 232, 213, 0.9)';
  for (const [sx, sy] of STARS) {
    ctx.beginPath();
    ctx.arc(sx, sy, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  // Sea.
  ctx.fillStyle = COLORS.sea;
  ctx.fillRect(x, 360, w, 110);
  ctx.strokeStyle = 'rgba(242, 232, 213, 0.35)';
  ctx.lineWidth = 2;
  for (const wy of [382, 408, 436]) {
    ctx.beginPath();
    ctx.moveTo(x + 20, wy);
    ctx.quadraticCurveTo(x + w / 2, wy - 6, x + w - 20, wy);
    ctx.stroke();
  }
  // Lighthouse tower.
  ctx.fillStyle = '#d8cfc0';
  ctx.beginPath();
  ctx.moveTo(1006, 470);
  ctx.lineTo(1018, 196);
  ctx.lineTo(1088, 196);
  ctx.lineTo(1100, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a3b2e';
  ctx.fillRect(1009, 300, 88, 26);
  ctx.fillRect(1013, 390, 80, 26);
  // Lamp room.
  ctx.fillStyle = '#1d1a16';
  ctx.fillRect(990, 128, 126, 68);
  ctx.fillStyle = state.lampLit ? COLORS.lampGlassLit : COLORS.lampGlassDark;
  ctx.fillRect(1000, 136, 106, 44);
  ctx.strokeStyle = '#0d0a08';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(1035, 136);
  ctx.lineTo(1035, 180);
  ctx.moveTo(1070, 136);
  ctx.lineTo(1070, 180);
  ctx.stroke();
  ctx.fillStyle = '#1d1a16';
  ctx.beginPath();
  ctx.moveTo(984, 128);
  ctx.lineTo(1122, 128);
  ctx.lineTo(1108, 106);
  ctx.lineTo(998, 106);
  ctx.closePath();
  ctx.fill();
  // The beam, clipped to the window, sweeping when lit.
  if (state.lampLit) {
    const angle = state.shotMode ? state.shotBeamAngle : -0.55 + 0.45 * Math.sin(timeMs / 1600);
    ctx.save();
    ctx.translate(LAMP_X, LAMP_Y);
    ctx.rotate(angle);
    const bg = ctx.createLinearGradient(0, 0, 340, 0);
    bg.addColorStop(0, 'rgba(255, 214, 120, 0.75)');
    bg.addColorStop(1, 'rgba(255, 214, 120, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(340, -42);
    ctx.lineTo(340, 42);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Glow on the glass.
    const glow = ctx.createRadialGradient(LAMP_X, LAMP_Y, 4, LAMP_X, LAMP_Y, 90);
    glow.addColorStop(0, 'rgba(255, 214, 120, 0.8)');
    glow.addColorStop(1, 'rgba(255, 214, 120, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(LAMP_X, LAMP_Y, 90, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // Window frame on top of everything inside it.
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x, y + 60);
  ctx.quadraticCurveTo(x + w / 2, y - 40, x + w, y + 60);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 8);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + 240);
  ctx.lineTo(x + w, y + 240);
  ctx.stroke();
}

function drawDialogueBar(ctx, state) {
  ctx.fillStyle = COLORS.dialogueBg;
  roundRect(ctx, 24, DIALOGUE_Y, STAGE_W - 48, DIALOGUE_H, 10);
  ctx.fill();
  ctx.strokeStyle = COLORS.dialogueBorder;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = COLORS.accent;
  ctx.fillRect(24, DIALOGUE_Y, 6, DIALOGUE_H);
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillStyle = COLORS.text;
  const name = state.dialogue.speaker + ':';
  ctx.fillText(name, 48, DIALOGUE_Y + 28);
  // Measure the name in the same bold font it was drawn in, or the
  // following text creeps onto it.
  const nameW = ctx.measureText(name + ' ').width;
  ctx.font = '20px Georgia, serif';
  const lines = wrapText(ctx, state.dialogue.text, STAGE_W - 48 - 48 - nameW - 24);
  lines.forEach((line, i) => {
    ctx.fillText(line, 48 + nameW, DIALOGUE_Y + 28 + i * 24);
  });
}

function drawInventory(ctx, state) {
  ctx.fillStyle = COLORS.inventoryBg;
  ctx.fillRect(0, INVENTORY_Y, STAGE_W, INVENTORY_H);
  ctx.fillStyle = COLORS.textDim;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('INVENTORY', 240, INVENTORY_Y + 30);
  ctx.font = '13px Georgia, serif';
  ctx.fillText('Click an object to select it, then click where to use it. Keys 1-4 use the room.', 240, INVENTORY_Y + 52);
  for (const slot of SLOTS) {
    const owned = slot.id === 'key' ? state.hasKey : state.hasOil;
    ctx.fillStyle = '#241d18';
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 8);
    ctx.fill();
    ctx.strokeStyle = state.selected === slot.id ? COLORS.accent : '#5a4a34';
    ctx.lineWidth = state.selected === slot.id ? 3 : 2;
    ctx.stroke();
    if (owned) {
      if (slot.id === 'key') drawKey(ctx, slot.x + 42, slot.y + 16, 0.55);
      else drawOilCan(ctx, slot.x + 42, slot.y + 30, 0.8);
      ctx.fillStyle = COLORS.textDim;
      ctx.font = '11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(ITEM_NAMES[slot.id], slot.x + slot.w / 2, slot.y + slot.h - 6);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = '#4a3a2c';
      ctx.font = '11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('empty', slot.x + slot.w / 2, slot.y + 32);
      ctx.textAlign = 'left';
    }
  }
  if (state.lampLit) {
    ctx.fillStyle = COLORS.accent;
    ctx.font = 'bold 18px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('THE LAMP IS LIT', STAGE_W - 32, INVENTORY_Y + 34);
    ctx.textAlign = 'left';
  }
}

function drawHover(ctx, state) {
  if (!state.hover) return;
  const r = HOTSPOTS[state.hover];
  ctx.strokeStyle = COLORS.accent;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  roundRect(ctx, r.x - 6, r.y - 6, r.w + 12, r.h + 12, 10);
  ctx.stroke();
  ctx.setLineDash([]);
  // Label pill by the cursor.
  ctx.font = 'bold 15px Georgia, serif';
  const label = r.label;
  const tw = ctx.measureText(label).width + 20;
  let lx = state.mouse.x + 16;
  let ly = state.mouse.y - 34;
  if (lx + tw > STAGE_W - 8) lx = state.mouse.x - tw - 12;
  if (ly < 8) ly = state.mouse.y + 20;
  ctx.fillStyle = 'rgba(16, 12, 10, 0.92)';
  roundRect(ctx, lx, ly, tw, 26, 6);
  ctx.fill();
  ctx.fillStyle = COLORS.text;
  ctx.fillText(label, lx + 10, ly + 18);
}

function drawPulse(ctx, state, timeMs) {
  if (!state.pulse) return;
  const age = timeMs - state.pulse.at;
  if (age > 450) {
    state.pulse = null;
    return;
  }
  const t = age / 450;
  ctx.strokeStyle = `rgba(181, 230, 29, ${1 - t})`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(state.pulse.x, state.pulse.y, 6 + t * 30, 0, Math.PI * 2);
  ctx.stroke();
}

// Paint one frame. timeMs drives the beam sweep and the click ring.
export function render(ctx, state, timeMs) {
  ctx.clearRect(0, 0, STAGE_W, STAGE_H);
  drawWallAndFloor(ctx);
  drawDoor(ctx);
  drawKeyOnHook(ctx, state);
  drawChest(ctx, state);
  drawMara(ctx);
  drawCat(ctx, state);
  drawWindow(ctx, state, timeMs);
  if (state.lampLit) {
    // Warm light spills into the room once the lamp burns.
    const glow = ctx.createRadialGradient(LAMP_X, LAMP_Y, 20, LAMP_X, LAMP_Y, 700);
    glow.addColorStop(0, 'rgba(255, 200, 110, 0.14)');
    glow.addColorStop(1, 'rgba(255, 200, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, STAGE_W, SCENE_H);
  }
  drawDialogueBar(ctx, state);
  drawInventory(ctx, state);
  drawHover(ctx, state);
  drawPulse(ctx, state, timeMs);
}
