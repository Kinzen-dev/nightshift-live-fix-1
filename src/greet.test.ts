import { describe, expect, test } from 'bun:test';
import { greet } from './greet';

describe('greet', () => {
  test('greets a user by name', () => {
    expect(greet({ name: 'Ada' })).toBe('Hi Ada');
  });

  test('does not throw and falls back when user is null', () => {
    expect(greet(null)).toBe('Hi there');
  });

  test('does not throw and falls back when user is undefined', () => {
    expect(greet(undefined)).toBe('Hi there');
  });
});
