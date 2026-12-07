import { render, screen, fireEvent } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { SelectOne } from "./SelectOne";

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

it("should not preselect disabled value", () => {
  const defaultOption = defaultProps.options[3];
  render(<SelectOne {...defaultProps} defaultValue={defaultOption.value} />);

  const options = screen.getAllByRole("radio", { checked: false });
  expect(options).toHaveLength(defaultProps.options.length);
  expect(screen.getByRole("radio", { name: defaultOption.label })).toBeDisabled();
});

it("should use preselected value even if component is disabled", () => {
  const defaultOption = defaultProps.options[2];
  render(<SelectOne {...defaultProps} disabled defaultValue={defaultOption.value} />);

  const options = screen.getAllByRole("radio", { checked: false });
  expect(options).toHaveLength(defaultProps.options.length - 1);
  expect(screen.getByRole("radio", { name: defaultOption.label })).toBeChecked();
});

it("should render in error state", () => {
  const { container } = render(<SelectOne {...defaultProps} error />);

  expect(container.getElementsByClassName("fdir-select-one-group")[0]).toHaveClass("error-border");
});

it("should trigger onBlur callback", () => {
  const onBlur = vi.fn<() => void>();
  render(<SelectOne {...defaultProps} onBlur={onBlur} />);

  fireEvent.blur(screen.getAllByRole("radio")[0]);
  expect(onBlur).toBeCalledTimes(1);
});
