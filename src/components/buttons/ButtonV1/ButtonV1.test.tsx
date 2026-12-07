import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { describe, expect, it } from "vitest";

import { ButtonV1 } from "./ButtonV1";

describe("ButtonV1", () => {
  it("should render a button with only a label", () => {
    const label = "Button Label";
    render(<ButtonV1 label={label} />);
    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("should render a disabled button", () => {
    const label = "Button Label";
    render(<ButtonV1 label={label} disabled />);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button).toHaveClass("fdir-button-v1--disabled");
  });

  it("should render a button with a negative style", () => {
    const label = "Button Label";
    render(<ButtonV1 label={label} negative />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("fdir-button-v1--negative");
  });

  it("should render a button with a ghost style", () => {
    const label = "Button Label";
    render(<ButtonV1 label={label} ghost />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("fdir-button-v1--ghost");
  });
});
