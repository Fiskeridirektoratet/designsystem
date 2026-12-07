import type { ReactNode } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import { fileDownloadUrl } from "@fdir-react/components/inputs/FormFileUpload/dummyProps";
import { Map } from "@fdir-react/components/maps";
import { Summary, SummaryRow, SummarySubHeader } from "@fdir-react/components/templates/Summary";

export const dummySummaryRows: ReactNode[] = [
  <SummarySubHeader
    key="custom-stuff"
    text="Some custom cases borrowed from the Star Wars universe"
  />,
  <div key="custom-component-row" className="fdir-summary_summary-row">
    <div className="fdir-summary_summary-row_upper-content">
      <Typography tag="h3" variant="body" className="fdir-summary_summary-row_upper-content_label">
        Custom component with h3
      </Typography>
      <Typography tag="p" variant="body" className="fdir-summary_summary-row_upper-content_detail">
        and p
      </Typography>
    </div>
  </div>,
  <SummaryRow
    key="allthethings"
    label="frodo"
    // labelSuffix="with sam"
    // detail="always hungry"
    text="let me tell you the story all about how my life got flipturned upside down, when a fella named sauron came to town"
    files={[
      {
        name: "potatoes.jpg",
        downloadUrl: fileDownloadUrl,
      },
    ]}
  />,
  <SummaryRow
    key="long-value"
    label="Very long label name"
    detail="VeryLongValueThatNeedsToWrapInAWayThatMakesSense"
  />,
  <SummarySubHeader key="hobbits" text="Hobbits" />,
  <SummaryRow key="size-hobbit" label="Size" detail="Small" />,
  <SummaryRow key="skills-hobbit" label="Skills" detail="Stealth, theft" />,
  <SummaryRow key="feet" label="Feet" text="Comparatively large, hairy, unshod" />,
  <SummarySubHeader key="elves" text="Elves" />,
  <SummaryRow key="size-elves" label="Size" detail="Medium" />,
  <SummaryRow key="skills-elves" label="Skills" detail="Yes" />,
  <SummaryRow key="feet-elves" label="Feet" text="Dainty, shod" />,
  <SummarySubHeader key="orx" text="Orcs" />,
  <div
    key="orcs-summary"
    style={{
      padding: "1rem",
    }}
  >
    <h3>There are many orcs with different features</h3>
    <br />
    <Summary
      title="Orcs"
      isCollapsable
      rows={[
        <SummarySubHeader key="frodo" text="Frodo" />,
        <SummaryRow key="orcness-frodo" label="Orcness" detail="3%" />,
        <SummaryRow key="hair-frodo" label="Hair" detail="Curly" />,
        <SummarySubHeader key="azog" text="Azog" />,
        <SummaryRow key="orcness-azog" label="Orcness" detail="130%" />,
        <SummaryRow key="hair-azog" label="Hair" detail="No" />,
      ]}
    />
  </div>,
  <SummarySubHeader key="gandalf" text="Gandalf" />,
  <SummaryRow key="size-gandalf" label="Size" detail="Wizard" />,
  <SummaryRow key="skills-gandalf" label="Skills" detail="Wizard" />,
  <SummaryRow key="feet-gandalf" label="Feet" detail="Wizard" />,
  <SummaryRow key="quote-gandalf" label="Quote" text="Wizard" />,
  <SummaryRow
    key="fav-place"
    label="Favourite place"
    detail="Smålungeren"
    text={
      <div
        style={{
          position: "relative",
          height: "400px",
          overflow: "hidden",
          borderRadius: "0.5rem",
        }}
      >
        <Map
          initialProps={{
            zoom: 16,
            latitude: 60.3904,
            longitude: 5.3284,
          }}
        />
      </div>
    }
  />,
  <SummaryRow
    key="fav-files"
    label="Favourite files"
    files={[
      {
        name: "magic_missilez_4_dayz.pdf",
        downloadUrl: fileDownloadUrl,
      },
      {
        name: "gobboz_meet_fire_ball.pdf",
        downloadUrl: fileDownloadUrl,
      },
      {
        name: "file_with_only_name.pdf",
        downloadUrl: "",
      },
    ]}
  />,
  <SummaryRow key="beast" label="Beast" detail="Yes" />,
  <h1
    key="in-conclusion"
    style={{
      padding: "1rem",
      margin: 0,
    }}
    className="fdir-summary_summary-row"
  >
    In conclusion:
  </h1>,
  <SummaryRow key="best" label="Best" detail="Gandalf" />,
];
