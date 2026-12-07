import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { StepNavigation } from "./StepNavigation";

const steps = [
  { key: 0, label: "Terms and Conditions", validated: true, onClick: () => {} },
  { key: 1, label: "Form", validated: false, onClick: () => {} },
  { key: 2, label: "Summary", validated: false, onClick: () => {} },
];

it("Renders without crashing", () => {
  const { container } = render(
    <StepNavigation steps={steps} currentStep={2} showInvalidPagesFromLastPage={false} />,
  );
  expect(container).toMatchSnapshot();
});

it("Renders with all props", () => {
  const { container } = render(
    <StepNavigation
      steps={steps}
      currentStep={1}
      highestStep={1}
      compact
      allowFutureNav
      showInvalidPagesFromLastPage={false}
    />,
  );
  expect(container).toMatchSnapshot();
});

it("Renders with invalid pages from last page", () => {
  const { container } = render(
    <StepNavigation steps={steps} currentStep={1} highestStep={2} compact allowFutureNav />,
  );
  expect(container).toMatchSnapshot();
});
