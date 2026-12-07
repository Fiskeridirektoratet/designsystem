import type { FormSummaryRowProps } from "@fdir-react/components/templates/FormSummary/types.ts";

import { render } from "@testing-library/react";
import { expect, it, describe } from "vitest";

import { FormSummaryPage } from "./FormSummaryPage";

const detailSection = {
  contentKey: "testDetail",
  contentType: "detail",
  contentTitle: "Title",
  contentValue: ["Value"],
};
const unknownTypeSection = {
  contentKey: "testDetail",
  contentType: "detail",
  contentTitle: "Title",
  contentValue: ["Value"],
};
const textAreaSection = {
  contentKey: "testTextArea",
  contentValue: ["Value"],
  contentTitle: "Title",
  contentType: "textArea",
  contentUnit: {},
};
const mapSection = {
  contentKey: "testMap",
  contentType: "map",
  contentTitle: "Title",
  // Dummy data
  contentValue: <span className="custom-element">Value</span>,
};
const selfContainedSection = {
  contentKey: "testSelfContained",
  contentValue: [
    <div key="testSelfContained" className="custom-self-contained-div">
      Custom self contained content.
    </div>,
  ],
  contentTitle: "Unused Section Title",
  contentType: "self-contained",
};
const rowSection = {
  contentKey: "test-row",
  contentTitle: "Title",
  contentType: "row",
};

describe("FormSummaryPage", () => {
  it("should render map section", () => {
    const sectionData = [mapSection];
    const { getByText } = render(
      <FormSummaryPage
        sectionTitle="Header title"
        sectionData={sectionData}
        headingLevel="h1"
        subHeadingLevel="h2"
        editable={false}
      />,
    );
    expect(getByText("Title")).toHaveClass("fdir-summary_summary-row_upper-content_label");
    expect(getByText("Value").closest("div")).toHaveClass("fdir-summary_summary-row_lower-content");
    expect(getByText("Value")).toHaveClass("custom-element");
  });

  it("should render row section", () => {
    const sectionData = [rowSection];
    const { getByText } = render(
      <FormSummaryPage
        sectionTitle="Header title"
        sectionData={sectionData}
        headingLevel="h1"
        subHeadingLevel="h2"
        editable={false}
      />,
    );
    expect(getByText("Title")).toHaveClass("fdir-typography--span fdir-summary_sub-header");
  });

  it("should render self-contained section", () => {
    const sectionData = [selfContainedSection];
    const { getByText, queryByText, container } = render(
      <FormSummaryPage
        sectionTitle="Header title"
        sectionData={sectionData}
        headingLevel="h1"
        subHeadingLevel="h2"
        editable={false}
      />,
    );

    // Verify self contained container is displayed
    const component = getByText("Custom self contained content.");
    expect(component.tagName).toBe("DIV");
    expect(component).toHaveClass("custom-self-contained-div");
    // Verify that the self contained value is rendered as is and not wrapped in SummaryRow
    expect(queryByText(selfContainedSection.contentTitle)).not.toBeInTheDocument();
    expect(container.querySelectorAll(".fdir-summary_summary-row")).toHaveLength(0);
  });

  it("should render ReactNode instead of sections", () => {
    const sectionData = <section className="custom-element">Test text in section</section>;
    const { getByText } = render(
      <FormSummaryPage
        sectionTitle="Header title"
        sectionData={sectionData}
        headingLevel="h1"
        subHeadingLevel="h2"
        editable={false}
      />,
    );
    expect(getByText("Test text in section").closest("div")).toHaveClass("fdir-summary");
    expect(getByText("Test text in section").tagName).toBe("SECTION");
  });

  it("should render files in all types of sections", () => {
    const sectionData: FormSummaryRowProps[] = [
      detailSection,
      unknownTypeSection,
      textAreaSection,
      mapSection,
    ].map((section, index) => ({
      ...section,
      files: [
        {
          name: `File-${index}`,
          downloadUrl: "url to file",
        },
      ],
    }));

    const { getByText } = render(
      <FormSummaryPage
        sectionTitle="Header title"
        sectionData={sectionData}
        headingLevel="h1"
        subHeadingLevel="h2"
        editable={false}
      />,
    );
    expect(getByText("File-0")).toBeVisible();
    expect(getByText("File-1")).toBeVisible();
    expect(getByText("File-2")).toBeVisible();
    expect(getByText("File-3")).toBeVisible();
  });
});
