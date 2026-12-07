// state.js: the whole game state and nothing else. Pure data, no DOM,
// so the logic test can import it and drive it without a browser.
export function freshState() {
  return {
    hasKey: false,
    chestOpen: false,
    hasOil: false,
    lampLit: false,
    // Inventory object currently selected, or null.
    selected: null,
    // Dialogue line shown in the bar: { speaker, text }.
    dialogue: {
      speaker: 'Mara',
      text: 'The lamp is dark, and the ship is due before midnight. I need oil, and the oil is in the sea chest.',
    },
    // How many times the cat has been clicked.
    catClicks: 0,
    // Last click point for the feedback ring: { x, y, at } or null.
    pulse: null,
    // Hovered hotspot id, or null. Set by input, read by render.
    hover: null,
    // Mouse position in stage coordinates, for the hover label.
    mouse: { x: 0, y: 0 },
    // True when a ?shot= URL staged this state for a screenshot.
    shotMode: false,
    // Fixed beam angle used in shot mode, so screenshots are deterministic.
    shotBeamAngle: -0.35,
  };
}
