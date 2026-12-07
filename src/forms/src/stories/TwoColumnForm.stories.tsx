import type { ComponentProps } from "react";
import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import type { FormSchema } from "../form/structure";

import { Form } from "../form/structure";
import TwoColumnForm from "../form/TwoColumnForm";
import { FormsSourceCodeLink } from "./form.stories.utils.tsx";
import { DynamicArrayPageForm } from "./schemas";
import { demoFormSchema } from "./schemas/demoForm";
import { simpleDemoFormSchema } from "./schemas/simpleDemoForm.ts";
import ValidationPageForm from "./schemas/ValidationPageForm";

type StoryArgs = Omit<ComponentProps<typeof TwoColumnForm>, "form">;

const meta = {
  title: "Forms/TwoColumnForm",
  component: TwoColumnForm,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof TwoColumnForm>;

export default meta;
type Story = StoryObj<StoryArgs>;

export const Default: Story = {
  globals: {
    a11y: {
      manual: true,
    },
  },
  render: () => {
    const [allowSubmission, setAllowSubmission] = useState(true);
    const bfs: FormSchema = demoFormSchema;
    const oldSubmit = bfs.onSubmit;

    bfs.onSubmit = (data: Record<string, unknown>, form?: Form) => {
      if (oldSubmit) {
        oldSubmit(data, form);
      }
      setAllowSubmission(false);
    };
    bfs.allowSubmission = allowSubmission;

    return (
      <>
        <FormsSourceCodeLink
          link={
            "https://stash.fiskeridirektoratet.no/projects/COMMON/repos/fdir-react/browse/src/forms/src/stories/schemas/demoForm.ts"
          }
        />
        <TwoColumnForm form={new Form(bfs)} />
      </>
    );
  },
};

export const Validations: Story = {
  render: () => (
    <>
      <FormsSourceCodeLink link="https://stash.fiskeridirektoratet.no/projects/COMMON/repos/fdir-react/browse/src/forms/src/stories/schemas/ValidationPageForm.ts" />
      <TwoColumnForm form={ValidationPageForm()} />
    </>
  ),
};

export const Simple: Story = {
  render: () => (
    <>
      <FormsSourceCodeLink link="https://stash.fiskeridirektoratet.no/projects/COMMON/repos/fdir-react/browse/src/forms/src/stories/schemas/simpleDemoForm.ts" />
      <TwoColumnForm form={new Form(simpleDemoFormSchema)} />
    </>
  ),
};

export const DynamicArrayPage: Story = {
  render: () => (
    <>
      <FormsSourceCodeLink link="https://stash.fiskeridirektoratet.no/projects/COMMON/repos/fdir-react/browse/src/forms/src/stories/schemas/DynamicArrayPageForm.ts" />
      <TwoColumnForm form={DynamicArrayPageForm()} />
    </>
  ),
};
