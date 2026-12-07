import { IconWrapper } from "@fdir-react/components/assets";
import { CallToActionButtonV1 } from "@fdir-react/components/buttons";
import { Typography } from "@fdir-react/components/data-presentation";
import { Grid, GridItem } from "@fdir-react/components/layout/Grid";
import { Cancel, Warning } from "@fdir-react/icons";
import { action } from "storybook/actions";

import type { BoxProps } from "./Box";

import { TextButton } from "../TextButton";
import Box from "./Box";

const boxArgTypes = {
  color: {
    options: ["white", "light", "dark", "call-to-action", "red", "transparent"],
    control: { type: "select" },
  },
  title: {
    control: { type: "text" },
  },
  description: {
    control: { type: "text" },
  },
  className: { table: { disable: true } },
  button: { table: { disable: true } },
  topButton: { table: { disable: true } },
  onTitleClick: { table: { disable: true } },
};

const boxArgs = {
  title: "Box title",
  description: "Box subtitle or description",
};

export default {
  title: "Deprecated/Box",
  component: Box,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id=2%3A5",
    },
  },
  args: boxArgs,
  argTypes: boxArgTypes,
  tags: ["deprecated"],
};

const BoxContent = <Typography variant="body">Box content goes here.</Typography>;

export const Base = {
  render: (args: BoxProps) => <Box {...args}>Use addon-controls to customise me!</Box>,
};

export const LightBoxWithButtons = () => (
  <Box
    title="Box title"
    description="Subtitle or description"
    color="light"
    button={
      <CallToActionButtonV1
        label="Box button"
        onClick={action("Box button clicked.")}
        variant="complementary"
      />
    }
    topButton={
      <TextButton
        icon={<IconWrapper source={Cancel} ariaHidden={false} />}
        onClick={action("Top button clicked")}
      />
    }
  >
    {BoxContent}
  </Box>
);

export const WhiteBoxInsideLightBox = () => (
  <Box color="light" title="Box title" description="Subtitle or description">
    <Box>{BoxContent}</Box>
  </Box>
);

export const BoxWithGrid = () => (
  <Box color="light">
    <Grid rowGap="s">
      <GridItem colSpan={10} colStart={2}>
        <Box>{BoxContent}</Box>
      </GridItem>
      <GridItem colSpan={10} colStart={2}>
        <Box>{BoxContent}</Box>
      </GridItem>
      <GridItem colSpan={10} colStart={2}>
        <Box>{BoxContent}</Box>
      </GridItem>
    </Grid>
  </Box>
);

export const RedBoxWithCenterButton = () => (
  <Box
    color="red"
    centerContent
    button={
      <CallToActionButtonV1
        label="Meld rømming"
        onClick={action("Box button clicked.")}
        variant="secondary"
      />
    }
  >
    <div className="fdir-list-item-box__flexCenter">
      <IconWrapper source={Warning} />
      <Typography variant="h2" className="fdir__white">
        Meld fra om rømt fisk
      </Typography>
    </div>
  </Box>
);
