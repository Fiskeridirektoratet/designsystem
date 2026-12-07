import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { StatusV2 } from "./StatusV2";

it("type draft should only render label even if content is given", () => {
  const { queryByText, getByText } = render(
    <StatusV2 type="draft" content="this should not be visible" label="Still my cool label" />,
  );
  expect(getByText("Still my cool label")).toBeInTheDocument();
  expect(queryByText("this should not be visible")).not.toBeInTheDocument();
});

it("should render a status with the style for success", () => {
  const { container } = render(
    <StatusV2 type="success" content="some content" label="My cool label" />,
  );
  const status = container.querySelector(".fdir-statusV2");
  expect(status).toHaveClass("fdir-statusV2--success");
});

it("should render a status with the style for info", () => {
  const { container } = render(
    <StatusV2 type="info" content="some content" label="My cool label" />,
  );
  const status = container.querySelector(".fdir-statusV2");
  expect(status).toHaveClass("fdir-statusV2--info");
});

it("should render a status with the style for aware", () => {
  const { container } = render(
    <StatusV2 type="aware" content="some content" label="My cool label" />,
  );
  const status = container.querySelector(".fdir-statusV2");
  expect(status).toHaveClass("fdir-statusV2--aware");
});

it("should render a status with the style for fail", () => {
  const { container } = render(
    <StatusV2 type="fail" content="some content" label="My cool label" />,
  );
  const status = container.querySelector(".fdir-statusV2");
  expect(status).toHaveClass("fdir-statusV2--fail");
});

it("should render a status with the style for draft", () => {
  const { container } = render(
    <StatusV2 type="draft" content="some content" label="My cool label" />,
  );
  const status = container.querySelector(".fdir-statusV2");
  expect(status).toHaveClass("fdir-statusV2--draft");
});
