import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Dropdown } from "./Dropdown";

const defaultProps = {
  name: "seasons",
  options: [
    { label: "Winter", value: "vinter" },
    { label: "Summer", value: "sommer" },
  ],
  title: "Seasons",
  selectLabel: "Which season do you prefer?",
};

it("should render with title and placeholder labels", () => {
  render(<Dropdown {...defaultProps} />);

  expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
  expect(screen.getByText(defaultProps.selectLabel)).toBeInTheDocument();
});

it("should render with default option selected", () => {
  render(<Dropdown {...defaultProps} defaultValue={defaultProps.options[1].value} />);

  expect(screen.queryByText(defaultProps.selectLabel)).not.toBeInTheDocument();
  // Shown in the list and as the selected option
  expect(screen.getAllByText(defaultProps.options[1].label)).toHaveLength(2);
  // Make sure hidden <input> has correct value
  expect(screen.getByRole("textbox", { hidden: true })).toHaveValue(defaultProps.options[1].value);
});

it("should handle selecting an option", async () => {
  const onChange = vi.fn<() => void>();
  render(<Dropdown {...defaultProps} onChange={onChange} />);

  await userEvent.click(screen.getByText(defaultProps.selectLabel));
  await userEvent.click(screen.getByText(defaultProps.options[0].label));

  expect(screen.getAllByText(defaultProps.options[0].label)).toHaveLength(2);
  expect(screen.getByRole("textbox", { hidden: true })).toHaveValue(defaultProps.options[0].value);
  expect(onChange).toBeCalledTimes(1);
});

it("should handle blur", () => {
  const onBlur = vi.fn<() => void>();
  render(
    <Dropdown {...defaultProps} defaultValue={defaultProps.options[1].value} onBlur={onBlur} />,
  );

  fireEvent.blur(screen.getByRole("button"));
  expect(onBlur).toBeCalledTimes(1);
});

it("should render in disabled state", () => {
  render(<Dropdown {...defaultProps} isDisabled />);

  expect(screen.getByRole("button")).toBeDisabled();
});

it("should render in error state", () => {
  render(<Dropdown {...defaultProps} isError />);

  expect(screen.getByRole("button")).toHaveClass("fdir-dd__header--error");
});

it("should display helper text", () => {
  render(<Dropdown {...defaultProps} helperText="Help me!" />);

  expect(screen.getByText("Help me!")).toBeInTheDocument();
});
