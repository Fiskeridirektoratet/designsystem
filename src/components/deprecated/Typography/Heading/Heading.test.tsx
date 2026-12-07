import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { H1, H2, H3, H4 } from "./Heading";

it("Renders without props prop", () => {
  for (const Heading of [H1, H2, H3]) {
    const { container } = render(<Heading />);
    expect(container).toMatchSnapshot();
  }
});

it("Renders with all props", () => {
  for (const Heading of [H1, H2, H3, H4]) {
    const { container } = render(
      <Heading marginAfter="small" marginBefore="small" className="custom">
        <p>Hello</p>
      </Heading>,
    );
    expect(container).toMatchSnapshot();
  }
});
