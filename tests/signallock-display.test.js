import test from 'node:test';
import assert from 'node:assert/strict';
import { glassBlur, pulseCursor } from '../signallock/display.js';

test('the glass stays soft on both standard and high-density displays', () => {
  assert.equal(glassBlur(1), 0.84);
  assert.equal(glassBlur(2), 0.52);
  assert.equal(glassBlur(3), 0.52);
});

test('waiting cursor starts lit, reverses for 450 ms and stops immediately on input', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const frames = [];
  const stop = pulseCursor(lit => frames.push(lit));
  assert.deepEqual(frames, [true]);
  t.mock.timers.tick(549);
  assert.deepEqual(frames, [true]);
  t.mock.timers.tick(1);
  assert.deepEqual(frames, [true, false]);
  t.mock.timers.tick(449);
  assert.deepEqual(frames, [true, false]);
  t.mock.timers.tick(1);
  assert.deepEqual(frames, [true, false, true]);
  t.mock.timers.tick(550);
  stop();
  t.mock.timers.tick(2000);
  assert.deepEqual(frames, [true, false, true, false]);
});

test('reduced motion leaves the cursor lit after three full cycles', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const frames = [];
  pulseCursor(lit => frames.push(lit), 3);
  for (let i = 0; i < 3; i++) {
    t.mock.timers.tick(550);
    t.mock.timers.tick(450);
  }
  assert.deepEqual(frames, [true, false, true, false, true, false, true]);
  t.mock.timers.tick(2000);
  assert.equal(frames.length, 7);
});
