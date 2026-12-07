import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Checkbox } from "./Checkbox";

const defaultProps = {
  label: "Jeg forstår",
  name: "bekreftelse",
  id: "bekreftelse",
  value: "yes",
};

it("should render with defaults in unchecked state", async () => {
  render(<Checkbox {...defaultProps} />);

  const checkbox = screen.getByRole("checkbox");

  expect(screen.getByText(defaultProps.label)).toBeInTheDocument();
  expect(screen.getByRole("checkbox")).not.toBeChecked();

  await userEvent.click(checkbox);
  expect(checkbox).toBeChecked();
});

it("should render with defaults in checked state", async () => {
  render(<Checkbox {...defaultProps} defaultChecked />);

  const checkbox = screen.getByRole("checkbox");
  expect(screen.getByRole("checkbox")).toBeChecked();

  await userEvent.click(checkbox);
  expect(checkbox).not.toBeChecked();
});

it("should render in disabled state", () => {
  render(<Checkbox {...defaultProps} disabled />);

  expect(screen.getByRole("checkbox")).toBeDisabled();
});

it("should trigger onBlur callback", () => {
  const onBlur = vi.fn<() => void>();
  render(<Checkbox {...defaultProps} onBlur={onBlur} />);

  fireEvent.blur(screen.getByRole("checkbox"));
  expect(onBlur).toBeCalledTimes(1);
});

it("should trigger onChange callback", async () => {
  const onChange = vi.fn<() => void>();
  render(<Checkbox {...defaultProps} onChange={onChange} />);

  const checkbox = screen.getByRole("checkbox");

  expect(checkbox).not.toBeChecked();
  await userEvent.click(checkbox);

  expect(checkbox).toBeChecked();
  expect(onChange).toBeCalledTimes(1);
});

it("should handle keyboard selection", async () => {
  render(<Checkbox {...defaultProps} />);

  const checkbox = screen.getByRole("checkbox");

  await userEvent.tab();
  expect(checkbox).toHaveFocus();
  await userEvent.keyboard("[space]");
  expect(checkbox).toBeChecked();

  await userEvent.keyboard("[space]");
  expect(checkbox).not.toBeChecked();
});

it("should display helper text", () => {
  render(<Checkbox {...defaultProps} helperText="Help me!" />);

  expect(screen.getByText("Help me!")).toBeInTheDocument();
});
