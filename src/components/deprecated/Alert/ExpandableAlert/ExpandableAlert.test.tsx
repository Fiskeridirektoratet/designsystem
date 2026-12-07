import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { ExpandableAlert } from "./ExpandableAlert";

it("Renders without crashing", () => {
  const { container } = render(
    <ExpandableAlert title="Title">This is an alert message.</ExpandableAlert>,
  );
  expect(container).toMatchSnapshot();
});

it("Renders with all props set", () => {
  const { container } = render(
    <ExpandableAlert title="Title" type="danger" noMargin isInitiallyExpanded>
      Text
    </ExpandableAlert>,
  );
  expect(container).toMatchSnapshot();
});
