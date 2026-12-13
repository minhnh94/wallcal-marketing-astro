// Run after astro build with node --test tests/hero-autoplay.test.mjs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const page = readFileSync('dist/index.html', 'utf8');
const script = [...page.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
  .map(match => match[1]).find(code => code.includes('[data-hero-video]'));

test('a rejected preview retries when ready, then yields to the sound player', async () => {
  const video = new EventTarget();
  const button = new EventTarget();
  const document = new EventTarget();
  const window = new EventTarget();
  let ready = false;
  let calls = 0;
  Object.assign(video, {
    paused: true, muted: true, loop: true, dataset: { soundSrc: 'full.mp4' },
    async play() {
      calls++;
      if (!ready) throw new DOMException('Media not ready', 'AbortError');
      this.paused = false;
    },
  });
  button.remove = () => {};
  document.querySelector = selector => selector === '[data-hero-video]' ? video : button;
  class IntersectionObserver {
    constructor(callback) { this.callback = callback; }
    observe() { this.callback([{ isIntersecting: true }]); }
    disconnect() {}
  }
  vm.runInNewContext(script, { document, window, IntersectionObserver, AbortController });
  await Promise.resolve();
  assert.ok(calls > 0);
  assert.equal(video.paused, true);
  ready = true;
  video.dispatchEvent(new Event('canplay'));
  assert.equal(video.paused, false, 'the ready video should start without a tap');
  assert.equal(video.muted, true);
  button.dispatchEvent(new Event('click'));
  assert.equal(video.src, 'full.mp4');
  assert.equal(video.controls, true);
  assert.equal(video.muted, false);
  assert.equal(video.loop, false);
  video.paused = true;
  window.dispatchEvent(new Event('pageshow'));
  document.dispatchEvent(new Event('visibilitychange'));
  document.dispatchEvent(new Event('click'));
  assert.equal(video.paused, true);
});
