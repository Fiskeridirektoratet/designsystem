import { IntlProvider } from "react-intl";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { fn } from "storybook/test";

import { FormFileUpload } from "./FormFileUpload";

export default {
  title: "Inputs/FileUpload/FormFileUpload",
  component: FormFileUpload,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=19287%3A13506&t=srzL8QF14rX4Cs3R-4",
    },
  },
} satisfies Meta<typeof FormFileUpload>;

type Story = StoryObj<typeof FormFileUpload>;

export const Default: Story = {
  args: {
    disabled: false,
    showFileNames: true,
    id: "basic-demo",
    name: "basic-demo",
    label: "Basic File Upload Demo",
    fileUploadPath: "path/does-not/exist",
    onUploadSuccess: fn(),
    updateUploadProgress: fn(),
    onUploadFailure: fn(),
    onBlur: fn(),
    onClick: fn(),
    fileUploadSuccessHandler: fn(),
  },
  render: (args) => (
    <IntlProvider locale="nb">
      <FormFileUpload {...args} />
    </IntlProvider>
  ),
};
