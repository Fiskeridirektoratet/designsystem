import React from "react";

import { vi } from "vitest";

vi.mock("@deck.gl/react", () => ({
  default: ({ children }: { children?: React.ReactNode }) =>
    React.createElement(
      "div",
      {
        "data-testid": "mock-deckgl",
      },
      children,
    ),
}));
