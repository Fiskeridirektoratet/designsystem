import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import type { CheckboxGroupProps } from "./CheckboxGroup";

import { CheckboxGroup } from "./CheckboxGroup";

const defaultProps: CheckboxGroupProps = {
  name: "animal",
  label: "Kryss av for hvilke dyr du har?",
  options: [
    {
      key: "cat",
      value: "cat",
      label: "Katt",
    },
    {
      key: "dog",
      value: "dog",
      label: "Hund",
    },
    {
      key: "mouse",
      value: "mouse",
      label: "Mus",
      disabled: true,
    },
  ],
};

it("should render with default props without preselected values", async () => {
  render(<CheckboxGroup {...defaultProps} />);

  const options = screen.getAllByRole("checkbox", { checked: false });
  expect(options).toHaveLength(defaultProps.options.length);
  expect(options[2]).toBeDisabled();

  // Select one value
  const newValue = defaultProps.options[1];
  await userEvent.click(screen.getByText(newValue.label));
  expect(screen.getByRole("checkbox", { name: newValue.label })).toBeChecked();
});

it("should render with preselected value", async () => {
  const defaultChecked = defaultProps.options[1];
  render(<CheckboxGroup {...defaultProps} defaultValues={[defaultChecked.value]} />);

  const options = screen.getAllByRole("checkbox", { checked: false });
  expect(options).toHaveLength(defaultProps.options.length - 1);
  expect(screen.getByRole("checkbox", { name: defaultChecked.label })).toBeChecked();

  // Select a different value
  const newValue = defaultProps.options[0];
  await userEvent.click(screen.getByText(newValue.label));
  expect(screen.getByRole("checkbox", { name: newValue.label })).toBeChecked();
  expect(screen.getByRole("checkbox", { name: defaultChecked.label })).toBeChecked();
});

it("may show error message", () => {
  render(<CheckboxGroup {...defaultProps} error infoMessage="Dette er en feilmelding" />);

  expect(screen.getByText("Dette er en feilmelding")).toBeInTheDocument();
});

it("may show info message", () => {
  render(<CheckboxGroup {...defaultProps} infoMessage="Dette er en info-melding" />);

  expect(screen.getByText("Dette er en info-melding")).toBeInTheDocument();
});

it("should trigger onChange callback", async () => {
  const onChange = vi.fn<() => void>();
  render(<CheckboxGroup {...defaultProps} onChange={onChange} />);

  const checkbox = screen.getAllByRole("checkbox")[0];

  expect(checkbox).not.toBeChecked();
  await userEvent.click(checkbox);

  expect(checkbox).toBeChecked();
  expect(onChange).toBeCalledTimes(1);
});

it("should handle keyboard selection", async () => {
  render(<CheckboxGroup {...defaultProps} />);

  const firstItem = screen.getAllByRole("checkbox")[0];

  await userEvent.tab();
  expect(firstItem).toHaveFocus();
  await userEvent.keyboard("[space]");
  expect(firstItem).toBeChecked();
});
