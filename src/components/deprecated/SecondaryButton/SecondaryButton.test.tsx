import { ChevronLeftSmall } from "@fdir-react/components/assets/icons/base";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SecondaryButton } from "./SecondaryButton";

describe("SecondaryButton", () => {
  it("should render a button with only a label", () => {
    const label = "Button Label";
    render(<SecondaryButton label={label} />);
    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("should render a disabled button", () => {
    const label = "Button Label";
    render(<SecondaryButton label={label} disabled />);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button).toHaveClass("fdir-secondary-button--disabled");
  });

  it("should render a button with a negative style", () => {
    const label = "Button Label";
    render(<SecondaryButton label={label} negative />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("fdir-secondary-button--negative");
  });

  it("should render a button with a ghost style", () => {
    const label = "Button Label";
    render(<SecondaryButton label={label} ghost />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("fdir-secondary-button--ghost");
  });

  it("should render a button with a label and an icon", () => {
    const label = "Button Label";
    const { getByText } = render(<SecondaryButton label={label} icon={ChevronLeftSmall} />);
    expect(getByText(label)).toBeInTheDocument();
  });
});
