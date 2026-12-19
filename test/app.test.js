import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greet } from '../src/app.js';

test('greets by name, or the world', () => {
  assert.equal(greet('Ana'), 'Hello, Ana');
  assert.equal(greet(null), 'Hello, world');
});
