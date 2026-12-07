import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { ActionPill } from "./ActionPill";

it("should render action pill", () => {
  const { container, getByText } = render(<ActionPill text="Handling kreves" />);
  expect(container.firstChild).toHaveClass("fdir-action-pill");
  expect(container.firstChild).not.toHaveClass("fdir-action-pill--done");
  expect(getByText("Handling kreves")).toBeInTheDocument();
});

it("should render action pill done", () => {
  const { container, getByText } = render(<ActionPill text="Handling utført" done />);
  expect(container.firstChild).toHaveClass("fdir-action-pill--done");
  expect(container.firstChild).not.toHaveClass("fdir-action-pill");
  expect(getByText("Handling utført")).toBeInTheDocument();
});
