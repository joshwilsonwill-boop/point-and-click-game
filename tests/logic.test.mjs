// logic.test.mjs: one small test for the risky logic, the use-item puzzle
// chain in world.js. Run: node --test tests/logic.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { freshState } from '../game/src/state.js';
import { clickHotspot, clickInventory, useSelectedOn } from '../game/src/world.js';

test('full win path: key, chest, lamp', () => {
  const s = freshState();
  clickHotspot(s, 'chest');
  assert.equal(s.chestOpen, false);
  assert.match(s.dialogue.text, /Locked/);
  clickHotspot(s, 'lamp');
  assert.equal(s.lampLit, false);
  assert.match(s.dialogue.text, /dry/);
  clickHotspot(s, 'key');
  assert.equal(s.hasKey, true);
  clickHotspot(s, 'chest');
  assert.equal(s.chestOpen, true);
  assert.equal(s.hasOil, true);
  clickHotspot(s, 'lamp');
  assert.equal(s.lampLit, true);
  assert.match(s.dialogue.text, /lit/);
});

test('selected oil on the lamp lights it, wrong uses are refused', () => {
  const s = freshState();
  clickHotspot(s, 'key');
  clickHotspot(s, 'chest');
  clickInventory(s, 'oil');
  assert.equal(s.selected, 'oil');
  useSelectedOn(s, 'oil', 'chest');
  assert.equal(s.lampLit, false);
  assert.match(s.dialogue.text, /does not belong/);
  useSelectedOn(s, 'oil', 'lamp');
  assert.equal(s.lampLit, true);
});

test('cat remembers the lamp', () => {
  const s = freshState();
  clickHotspot(s, 'cat');
  const dark = s.dialogue.text;
  clickHotspot(s, 'key');
  clickHotspot(s, 'chest');
  clickHotspot(s, 'lamp');
  clickHotspot(s, 'cat');
  assert.notEqual(s.dialogue.text, dark);
  assert.match(s.dialogue.text, /light is back|Purring|satisfied/);
});
