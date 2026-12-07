import { colors } from "@fdir-react/components/assets/graphics/Pill";
import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { StatusPill } from "./StatusPill";

it("should render grade pill with blue color", () => {
  const color = "blue";
  const { container, getByText } = render(<StatusPill color={color} content="Meget god" />);
  expect(container.querySelector(".fdir-pill")).toHaveClass("fdir-pill");
  const svgElement = container.querySelector("svg");
  const circle = svgElement?.querySelector("circle");
  const rect = svgElement?.querySelector("rect");
  expect(getByText("Meget god")).toBeInTheDocument();
  expect(circle?.getAttribute("fill")).toEqual(colors[color].circleColor);
  expect(rect?.getAttribute("stroke")).toEqual(colors[color].borderColor);
});

it("should render pill with status date", () => {
  const { getByText } = render(
    <StatusPill content={new Date("2023-02-13T10:57:49.285Z")} color="purple" />,
  );
  expect(getByText("13.02")).toBeInTheDocument();
});
