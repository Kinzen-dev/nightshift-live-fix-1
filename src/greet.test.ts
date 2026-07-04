import { test, expect } from "bun:test";
import { greet } from "./greet";

test("greets a user by name", () => {
  expect(greet({ name: "Ada" })).toBe("Hi Ada");
});

test("falls back to a generic greeting when there is no user", () => {
  expect(greet(null)).toBe("Hi there");
});
