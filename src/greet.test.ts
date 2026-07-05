import { describe, expect, test } from 'bun:test';
import { greet } from './greet';

describe('greet', () => {
  test('falls back to a generic greeting when user is null', () => {
    expect(greet(null)).toBe('Hi there');
  });

  test('falls back to a generic greeting when user is undefined', () => {
    expect(greet(undefined)).toBe('Hi there');
  });

  test('greets a user by name', () => {
    expect(greet({ name: 'Ada' })).toBe('Hi Ada');
  });
});
