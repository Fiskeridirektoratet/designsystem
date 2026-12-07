import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { Typography } from "./Typography";

it("Renders h1", () => {
  const { container } = render(<Typography tag="h1" />);
  expect(container).toMatchSnapshot();
});

it("Renders h2", () => {
  const { container } = render(<Typography tag="h2" />);
  expect(container).toMatchSnapshot();
});

it("Renders h3", () => {
  const { container } = render(<Typography tag="h3" />);
  expect(container).toMatchSnapshot();
});

it("Renders h4", () => {
  const { container } = render(<Typography tag="h4" />);
  expect(container).toMatchSnapshot();
});

it("Renders p", () => {
  const { container } = render(<Typography tag="p" />);
  expect(container).toMatchSnapshot();
});

it("Renders span", () => {
  const { container } = render(<Typography tag="span" />);
  expect(container).toMatchSnapshot();
});

it("Renders H2 with class indicating H3 styling", () => {
  const { container } = render(<Typography tag="h2" variant="h3" />);
  expect(container).toMatchSnapshot();
});
