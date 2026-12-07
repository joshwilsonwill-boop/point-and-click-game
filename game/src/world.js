// world.js: what happens when the player clicks something. Pure logic over
// the state object, no DOM and no drawing, so it can be tested in Node.
import { say, catLine } from './dialogue.js';

export const ITEM_NAMES = { key: 'Brass key', oil: 'Oil can' };

function useKeyOnChest(state) {
  if (state.chestOpen) {
    say(state, 'Mara', 'The chest stands open. The oil can is already in my hand.');
    return;
  }
  state.chestOpen = true;
  state.hasOil = true;
  say(state, 'Mara', 'The key turns. Inside, wrapped in sailcloth: an oil can, still half full.');
}

function useOilOnLamp(state) {
  if (state.lampLit) {
    say(state, 'Mara', 'The lamp burns bright. The ship will see us.');
    return;
  }
  state.lampLit = true;
  state.selected = null;
  say(state, 'Mara', 'The lamp is lit. Out there on the black water, the ship will see us home.');
}

// A click on a hotspot with no inventory object selected.
export function clickHotspot(state, id) {
  if (id === 'key') {
    if (state.hasKey) return;
    state.hasKey = true;
    say(state, 'Mara', 'A brass key, still warm from the hook. This opens something, surely.');
    return;
  }
  if (id === 'chest') {
    if (!state.hasKey) {
      say(state, 'Mara', 'Locked fast. The sea chest needs its key.');
      return;
    }
    useKeyOnChest(state);
    return;
  }
  if (id === 'lamp') {
    if (!state.hasOil) {
      say(state, 'Mara', 'The lamp is dry as bone. It needs oil.');
      return;
    }
    useOilOnLamp(state);
    return;
  }
  if (id === 'cat') {
    state.catClicks += 1;
    say(state, 'Cat', catLine(state));
  }
}

// A click on a hotspot while an inventory object is selected: try to use it.
export function useSelectedOn(state, item, hotspot) {
  if (item === 'key' && hotspot === 'chest') {
    useKeyOnChest(state);
    return;
  }
  if (item === 'oil' && hotspot === 'lamp') {
    useOilOnLamp(state);
    return;
  }
  if (item === 'oil' && hotspot === 'cat') {
    say(state, 'Cat', 'The cat sniffs the oil can, sneezes, and thinks less of you.');
    return;
  }
  if (item === 'key' && hotspot === 'lamp') {
    say(state, 'Mara', 'No keyhole on the lamp. It wants oil, not keys.');
    return;
  }
  say(state, 'Mara', 'That does not belong there.');
}

// A click on an inventory slot: select the object, or deselect it.
export function clickInventory(state, item) {
  if (state.selected === item) {
    state.selected = null;
    return;
  }
  state.selected = item;
  if (item === 'key') say(state, 'Mara', 'The brass key. It must fit something in this room.');
  if (item === 'oil') say(state, 'Mara', 'The oil can. Heavy, and the lamp is thirsty.');
}
