import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { RadioGroup } from "./RadioGroup";

const defaultProps = {
  name: "seasons",
  options: [
    {
      value: "vår",
      label: "Spring",
    },
    {
      value: "sommer",
      label: "Summer",
    },
    {
      value: "høst",
      label: "Autumn",
    },
    {
      value: "vinter",
      label: "Winter",
      disabled: true,
    },
  ],
};

it("should render with defaults without preselected value", async () => {
  render(<RadioGroup {...defaultProps} />);

  const options = screen.getAllByRole("radio", { checked: false });
  expect(options).toHaveLength(defaultProps.options.length);
  expect(options[3]).toBeDisabled();

  // Select one value
  const newValue = defaultProps.options[2];
  await userEvent.click(screen.getByText(newValue.label));
  expect(screen.getByRole("radio", { name: newValue.label })).toBeChecked();
});

it("should render with defaults with preselected value", async () => {
  const defaultOption = defaultProps.options[1];
  render(<RadioGroup {...defaultProps} defaultValue={defaultOption.value} />);

  const options = screen.getAllByRole("radio", { checked: false });
  expect(options).toHaveLength(defaultProps.options.length - 1);
  expect(screen.getByRole("radio", { name: defaultOption.label })).toBeChecked();

  // Select a different value
  const newValue = defaultProps.options[2];
  await userEvent.click(screen.getByText(newValue.label));
  expect(screen.getByRole("radio", { name: newValue.label })).toBeChecked();
  expect(screen.getByRole("radio", { name: defaultOption.label })).not.toBeChecked();
});

it("should not preselect disabled value", () => {
  const defaultOption = defaultProps.options[3];
  render(<RadioGroup {...defaultProps} defaultValue={defaultOption.value} />);

  const options = screen.getAllByRole("radio", { checked: false });
  expect(options).toHaveLength(defaultProps.options.length);
  expect(screen.getByRole("radio", { name: defaultOption.label })).toBeDisabled();
});

it("should render in error state", () => {
  const { container } = render(<RadioGroup {...defaultProps} error />);

  expect(container.getElementsByClassName("fdir-radio-group")[0]).toHaveClass("error-border");
});

it("should trigger onBlur callback", () => {
  const onBlur = vi.fn<() => void>();
  render(<RadioGroup {...defaultProps} onBlur={onBlur} />);

  fireEvent.blur(screen.getAllByRole("radio")[0]);
  expect(onBlur).toBeCalledTimes(1);
});

it("should trigger onChange callback", async () => {
  const onChange = vi.fn<() => void>();
  render(<RadioGroup {...defaultProps} onChange={onChange} />);

  const radio = screen.getAllByRole("radio")[0];

  expect(radio).not.toBeChecked();
  await userEvent.click(radio);

  expect(radio).toBeChecked();
  expect(onChange).toBeCalledTimes(2);
});

it("should handle keyboard selection", async () => {
  render(<RadioGroup {...defaultProps} />);

  const firstItem = screen.getAllByRole("radio")[0];

  await userEvent.tab();
  expect(firstItem).toHaveFocus();
  await userEvent.keyboard("[space]");
  expect(firstItem).toBeChecked();
});

it("should display helper text", () => {
  render(<RadioGroup {...defaultProps} helperText="Help me!" />);

  expect(screen.getByText("Help me!")).toBeInTheDocument();
});
