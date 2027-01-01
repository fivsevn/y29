import test from 'node:test';
import assert from 'node:assert/strict';
import { channelTrace, glassBlur, glassSurface, pulseCursor, portrait, portraitScale } from '../signallock/display.js';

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

test('the upper right readout bends down and SYS bends up, with the center fixed', () => {
  const {project}=glassSurface(304,320);
  assert.deepEqual(project(152,160),{x:152,y:160});
  const runtime=project(263,23),sys=project(266,294);
  assert.ok(Math.abs(runtime.y-26.72)<.02 && Math.abs(runtime.x-262.19)<.02);
  assert.ok(Math.abs(sys.y-292.39)<.02 && Math.abs(sys.x-263.82)<.02);
});

test('forward text placement inverts the pixel map to within the original line grain', () => {
  for (const [w,h] of [[255,315],[304,320],[326,382],[560,420]]) {
    const surface=glassSurface(w,h);
    const {width,height}=surface;
    const data=new Uint8ClampedArray(width*height*4);
    surface.paint(data);
    for (let i=3;i<width-3;i+=7) for (let j=6;j<height-6;j+=13) {
      const x=(i+.5)*w/width,y=(j+.5)*h/height;
      const p=(j*width+i)*4;
      const ink=surface.project(x+32*(data[p]/255-.5),y+32*(data[p+1]/255-.5));
      assert.ok(Math.abs(ink.x-x)<.4 && Math.abs(ink.y-y)<.1);
    }
  }
});

test('phones, rotated phones, desktop and constrained hosts scale the same face', () => {
  const {w,h}=portrait;
  assert.ok(w<h);
  for (const [width,height] of [[320,568],[375,812],[390,644],[844,390],[768,1024],[1440,900],[1920,1080],[640,220]]) {
    for (const gap of [0,64]) {
      const scale=portraitScale(width,height,width-gap,height-gap);
      assert.ok(scale>0);
      assert.ok(w*scale<=width-gap+1e-7 && h*scale<=height-gap+1e-7);
      assert.ok(w*scale<=360 && w*scale<h*scale);
    }
  }
  assert.equal(portraitScale(1440,900),portraitScale(900,1440));
  assert.equal(portraitScale(390,644),portraitScale(390,844));
});

test('all channel traces stay still, distinct and within the scope for all 15 rounds', () => {
  const traces = new Set();
  for (let round=1;round<=15;round++) {
    for (const id of 'ABC') {
      const samples=channelTrace(id,round);
      assert.deepEqual(samples,channelTrace(id,round));
      assert.equal(samples.length,441);
      assert.ok(samples.every(n=>Number.isFinite(n)&&Math.abs(n)<=1));
      assert.ok(Math.min(...samples)<0 && Math.max(...samples)>0);
      traces.add(samples.map(n=>n.toFixed(2)).join(','));
    }
  }
  assert.equal(traces.size,45);
});
