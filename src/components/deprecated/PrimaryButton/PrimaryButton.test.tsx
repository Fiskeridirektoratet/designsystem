import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { PrimaryButton } from "./PrimaryButton";

it("Renders without crashing", () => {
  const { container } = render(
    <PrimaryButton
      id="test-btn"
      label="Default Variant Button"
      ariaProps={{ "aria-label": "test" }}
    />,
  );
  expect(container).toMatchSnapshot();
});

it("Render Call-to-action variant", () => {
  const { container } = render(
    <PrimaryButton
      id="cta-btn"
      label="CTA Button"
      variant="primary"
      ariaProps={{ "aria-label": "cta" }}
    />,
  );
  expect(container).toMatchSnapshot();
});
