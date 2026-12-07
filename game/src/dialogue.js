// dialogue.js: every line the game can say. One table per speaker moment,
// so the cat remembers the lamp and answers differently after the win.
export const CAT_LINES_DARK = [
  'Mrrp. The cat watches you with the patience of the tide.',
  'The cat winds around your ankle, then points its tail at the dark lamp.',
  'A slow blink. The cat has seen a hundred ships come home.',
  'The cat yawns, unimpressed by your hurry.',
];

export const CAT_LINES_LIT = [
  'The cat sits taller. Even it knows the light is back.',
  'Purring now, loud as a small engine.',
  'The cat curls up by the door, satisfied. The night is ours.',
];

// Pick the cat line for this click count and lamp state.
export function catLine(state) {
  const lines = state.lampLit ? CAT_LINES_LIT : CAT_LINES_DARK;
  return lines[(state.catClicks - 1) % lines.length];
}

export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}
