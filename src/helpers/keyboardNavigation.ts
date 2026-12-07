import type { KeyboardEvent } from "react";

export const getNextCursor = (event: KeyboardEvent, cursor: number, cursorMax: number) => {
  const key = event.key;
  const shiftHeld = event.shiftKey;
  const cursorMin = 0;

  let nextCursor = cursor;

  if (key === "ArrowUp") {
    event.preventDefault();
    nextCursor = cursor - 1;
    if (nextCursor < cursorMin) {
      nextCursor = cursorMax;
    }
  } else if (key === "ArrowDown") {
    event.preventDefault();
    nextCursor = cursor + 1;
    if (nextCursor > cursorMax) {
      nextCursor = cursorMin;
    }
  } else if (key === "Tab") {
    if (shiftHeld) {
      if (cursor > cursorMin) {
        event.preventDefault();
        nextCursor = cursor - 1;
      } else {
        nextCursor = cursor;
      }
    } else if (cursor < cursorMax) {
      event.preventDefault();
      nextCursor = cursor + 1;
    } else {
      nextCursor = cursorMax;
    }
  }

  return nextCursor;
};

export const closeMenu = (event: KeyboardEvent, closeFunc: () => void) => {
  const key = event.key;

  if (key === "Escape") {
    event.preventDefault();
    closeFunc();
  }
};

export const selectItem = (event: KeyboardEvent, selectFunc: () => void) => {
  const key = event.key;

  if (key === " " || key === "Enter") {
    event.preventDefault();
    selectFunc();
  }
};
