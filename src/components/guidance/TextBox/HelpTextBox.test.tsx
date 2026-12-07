import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { HelpTextBox } from "./HelpTextBox";

it("Renders without crashing", () => {
  const { container } = render(<HelpTextBox text="Lorem ipsum is cool" />);
  expect(container).toMatchSnapshot();
});
