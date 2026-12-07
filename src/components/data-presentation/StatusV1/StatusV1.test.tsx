import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { StatusV1 } from "./StatusV1";

it("should render status with label and content", () => {
  const { getByText } = render(<StatusV1 content="some content" label="My cool label" />);
  expect(getByText("My cool label")).toBeInTheDocument();
});

it("type draft should only render label even if content is given", () => {
  const { queryByText, getByText } = render(
    <StatusV1 type="draft" content="this should not be visible" label="Still my cool label" />,
  );
  expect(getByText("Still my cool label")).toBeInTheDocument();
  expect(queryByText("this should not be visible")).not.toBeInTheDocument();
});

it("should render a status with the style for success", () => {
  const { container } = render(
    <StatusV1 type="success" content="some content" label="My cool label" />,
  );
  const status = container.querySelector(".fdir-status");
  expect(status).toHaveClass("fdir-status--success");
});

it("should render a status with the style for info", () => {
  const { container } = render(
    <StatusV1 type="info" content="some content" label="My cool label" />,
  );
  const status = container.querySelector(".fdir-status");
  expect(status).toHaveClass("fdir-status--info");
});

it("should render a status with the style for aware", () => {
  const { container } = render(
    <StatusV1 type="aware" content="some content" label="My cool label" />,
  );
  const status = container.querySelector(".fdir-status");
  expect(status).toHaveClass("fdir-status--aware");
});

it("should render a status with the style for fail", () => {
  const { container } = render(
    <StatusV1 type="fail" content="some content" label="My cool label" />,
  );
  const status = container.querySelector(".fdir-status");
  expect(status).toHaveClass("fdir-status--fail");
});

it("should render a status with the style for draft", () => {
  const { container } = render(
    <StatusV1 type="draft" content="some content" label="My cool label" />,
  );
  const status = container.querySelector(".fdir-status");
  expect(status).toHaveClass("fdir-status--draft");
});
