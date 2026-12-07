import type { KeyboardEvent } from "react";

import { describe, expect, it, vi } from "vitest";

import { getNextCursor, closeMenu, selectItem } from "./keyboardNavigation";

describe("getNextCursor", () => {
  it("should handle ArrowUp press", () => {
    const event = { key: "ArrowUp", preventDefault: () => {} } as KeyboardEvent;
    // Navigate up the list by one
    expect(getNextCursor(event, 2, 4)).toEqual(1);
    // Already at first item, so wrap around to the end
    expect(getNextCursor(event, 0, 4)).toEqual(4);
    // Just one item, for sanity's sake
    expect(getNextCursor(event, 0, 0)).toEqual(0);
  });

  it("should handle ArrowDown press", () => {
    const event = { key: "ArrowDown", preventDefault: () => {} } as KeyboardEvent;
    // Navigate down the list by one
    expect(getNextCursor(event, 2, 4)).toEqual(3);
    // Already at last item, so wrap around to the beginning
    expect(getNextCursor(event, 4, 4)).toEqual(0);
    // Just one item, for sanity's sake
    expect(getNextCursor(event, 0, 0)).toEqual(0);
  });

  it("should handle Tab press", () => {
    const event = { key: "Tab", preventDefault: () => {} } as KeyboardEvent;
    // Navigate down the list by one
    expect(getNextCursor(event, 2, 4)).toEqual(3);
    // Already at last item, stay at the last item (allow browser to move focus out)
    expect(getNextCursor(event, 4, 4)).toEqual(4);
    // Just one item, for sanity's sake
    expect(getNextCursor(event, 0, 0)).toEqual(0);
  });
});

describe("closeMenu", () => {
  it("should close the menu on escape key press", () => {
    const callback = vi.fn<() => void>();
    const event = { key: "Escape", preventDefault: () => {} } as KeyboardEvent;

    closeMenu(event, callback);

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("should not close the menu on any other key press", () => {
    const callback = vi.fn<() => void>();
    const event = { key: "Enter", preventDefault: () => {} } as KeyboardEvent;

    closeMenu(event, callback);

    expect(callback).toHaveBeenCalledTimes(0);
  });
});

describe("selectItem", () => {
  it("should select item on enter key press", () => {
    const callback = vi.fn<() => void>();
    const event = { key: "Enter", preventDefault: () => {} } as KeyboardEvent;

    selectItem(event, callback);

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("should not select item on any other key press", () => {
    const callback = vi.fn<() => void>();
    const event = { key: "Escape", preventDefault: () => {} } as KeyboardEvent;

    selectItem(event, callback);

    expect(callback).toHaveBeenCalledTimes(0);
  });
});
