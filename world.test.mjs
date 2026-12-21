import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from './game/src/world.js';

test('starting a run resets points and lives', () => {
  const w = new World({seed: 42});
  w.score = 200; w.lives = 1;
  w.startGame();
  assert.deepEqual([w.state, w.score, w.lives, w.wave], ['playing', 0, 3, 1]);
  assert.ok(w.balls.length && w.bricks.length);
});

test('the multiplier increases every four links and caps at eight', () => {
  const w = new World({seed: 42});
  for (const [combo, expected] of [[0,1],[3,1],[4,2],[27,7],[28,8],[32,8]]) {
    w.combo = combo;
    assert.equal(w.multiplier, expected);
  }
});

test('each of the six waves has a reproducible layout', () => {
  const a = new World({seed: 17});
  const b = new World({seed: 17});
  for (let wave = 1; wave <= 6; wave++) {
    const bricks = a.buildBricks(wave);
    assert.ok(bricks.length > 0);
    assert.deepEqual(bricks, b.buildBricks(wave));
  }
});
