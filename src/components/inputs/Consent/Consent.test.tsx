import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Consent } from "./Consent";

const defaultProps = {
  description: "Aksepterer du?",
  checkboxLabel: "Jeg forstår",
  name: "bekreftelse",
  id: "bekreftelse",
  value: "yes",
};

it("should render with defaults in unchecked state", async () => {
  render(<Consent {...defaultProps} />);

  const checkbox = screen.getByRole("checkbox");

  expect(screen.getByText(defaultProps.description)).toBeInTheDocument();
  expect(screen.getByText(defaultProps.checkboxLabel)).toBeInTheDocument();
  expect(screen.getByRole("checkbox")).not.toBeChecked();

  await userEvent.click(checkbox);
  expect(checkbox).toBeChecked();
});

it("should render with defaults in checked state", async () => {
  render(<Consent {...defaultProps} defaultChecked />);

  const checkbox = screen.getByRole("checkbox");
  expect(screen.getByRole("checkbox")).toBeChecked();

  await userEvent.click(checkbox);
  expect(checkbox).not.toBeChecked();
});

it("should render in disabled state", () => {
  render(<Consent {...defaultProps} disabled />);

  expect(screen.getByRole("checkbox")).toBeDisabled();
});

it("should trigger onBlur callback", () => {
  const onBlur = vi.fn<() => void>();

  render(<Consent {...defaultProps} onBlur={onBlur} />);

  fireEvent.blur(screen.getByRole("checkbox"));
  expect(onBlur).toBeCalledTimes(1);
});

it("should trigger onChange callback", async () => {
  const onChange = vi.fn<() => void>();
  render(<Consent {...defaultProps} onChange={onChange} />);

  const checkbox = screen.getByRole("checkbox");

  expect(checkbox).not.toBeChecked();
  await userEvent.click(checkbox);

  expect(checkbox).toBeChecked();
  expect(onChange).toBeCalledTimes(1);
});

it("should handle keyboard selection", async () => {
  render(<Consent {...defaultProps} />);

  const checkbox = screen.getByRole("checkbox");

  await userEvent.tab();
  expect(checkbox).toHaveFocus();
  await userEvent.keyboard("[space]");
  expect(checkbox).toBeChecked();

  await userEvent.keyboard("[space]");
  expect(checkbox).not.toBeChecked();
});

it("should display helper text", () => {
  render(<Consent {...defaultProps} helperText="Help me!" />);

  expect(screen.getByText("Help me!")).toBeInTheDocument();
});
