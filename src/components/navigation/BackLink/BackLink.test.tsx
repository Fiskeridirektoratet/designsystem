import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { BackLink } from "./BackLink";

const href = "/place";
const currentPageLabel = "her";
const backLinkLable = "tilbake";

it("Matches snapshot", () => {
  const { container } = render(
    <BackLink href={href} linkLabel={backLinkLable} currentPageLabel={currentPageLabel} />,
  );
  expect(container).toMatchSnapshot();
});
