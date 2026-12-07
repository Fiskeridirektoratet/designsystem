import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import type SectionProps from "../../types";

import HelpTextSection from "./HelpTextBoxSection";

it("should render help text correctly", () => {
  const helpText = "This is some very helpful text, 10/10 would read again";
  type MockProps = Subset<SectionProps>;
  const props: MockProps = {
    section: {
      input: {
        type: "helpText",
        props: {
          text: helpText,
        },
      },
    },
  };
  render(<HelpTextSection {...(props as unknown as SectionProps)} />);
  expect(screen.getByText(helpText)).toBeInTheDocument();
});
