import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { Footer } from "./Footer";

it("Contains the required information", () => {
  render(<Footer />);

  expect(
    screen.getByText(
      (content, element) => content !== "" && element?.textContent === "Driftsmeldinger",
    ),
  ).toBeInTheDocument();
  expect(
    screen.getByText(
      (content, element) => content !== "" && element?.textContent === "Meld fra om tekniske feil",
    ),
  ).toBeInTheDocument();
});
