import { describe, expect, it } from "vitest";
import { cn } from "../../src/utils/cn";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("handles conditional classes", () => {
    expect(cn("a", false && "b", "c")).toBe("a c");
  });

  it("handles undefined and null", () => {
    expect(cn("a", undefined, null, "b")).toBe("a b");
  });

  it("resolves tailwind conflicts", () => {
    expect(cn("px-4 px-6")).toBe("px-6");
  });

  it("returns empty string for no args", () => {
    expect(cn()).toBe("");
  });
});
