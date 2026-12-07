import { colors } from "@fdir-react/components/assets/graphics/Pill";
import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { StatusInlineV1 } from "./StatusInlineV1";

it("should render grade status with blue color", () => {
  const color = "blue";
  const { container, getByText } = render(<StatusInlineV1 color={color} content="Meget god" />);
  expect(container.querySelector(".fdir-status-inline")).toHaveClass("fdir-status-inline");
  const svgElement = container.querySelector("svg") as SVGSVGElement;
  expect(svgElement).toBeInTheDocument();
  const circle = svgElement.querySelector("circle");
  const rect = svgElement.querySelectorAll("rect")[1];
  expect(getByText("Meget god")).toBeInTheDocument();
  expect(circle?.getAttribute("fill")).toEqual(colors[color].circleColor);
  expect(rect?.getAttribute("stroke")).toEqual(colors[color].borderColor);
});

it("should render status with status date", () => {
  const { getByText } = render(
    <StatusInlineV1 content={new Date("2023-02-13T10:57:49.285Z")} color="purple" />,
  );
  expect(getByText("13.02")).toBeInTheDocument();
});
