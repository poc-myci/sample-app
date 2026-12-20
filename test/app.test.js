import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greet } from '../src/app.js';

test('greets by name, or the world', () => {
  assert.equal(greet('Ana'), 'Hello, Ana');
  assert.equal(greet(null), 'Hello, world');
});

test('says where it runs, if it knows', () => {
  assert.equal(greet('Ana', 'dev'), 'Hello, Ana from dev');
});
