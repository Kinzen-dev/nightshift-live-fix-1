import { test } from 'node:test';
import assert from 'node:assert/strict';
import { greet } from './greet.ts';

test('greet() returns a fallback greeting when user is null', () => {
  // Reproduces Sentry error: TypeError: Cannot read properties of null (reading 'name')
  assert.doesNotThrow(() => greet(null));
});

test('greet() still greets a user by name', () => {
  assert.equal(greet({ name: 'Ada' }), 'Hi Ada');
});
