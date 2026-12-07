import type { ComponentProps } from "react";
import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { simpleDemoSingleColumnFormSchema } from "@fdir-react/forms/src/stories/schemas/simpleDemoForm.ts";

import type { FormSchema } from "../form/structure";

import SingleColumnForm from "../form/SingleColumnForm";
import { Form } from "../form/structure";
import { FormsSourceCodeLink } from "./form.stories.utils";
import { singleColumnSchema } from "./schemas";

type StoryArgs = Omit<ComponentProps<typeof SingleColumnForm>, "form">;

const meta = {
  title: "Forms/SingleColumnForm",
  component: SingleColumnForm,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof SingleColumnForm>;

export default meta;
type Story = StoryObj<StoryArgs>;

export const Default: Story = {
  render: () => (
    <>
      <FormsSourceCodeLink link="https://stash.fiskeridirektoratet.no/projects/COMMON/repos/fdir-react/browse/src/forms/src/stories/schemas/simpleDemoForm.ts" />
      <SingleColumnForm form={new Form(simpleDemoSingleColumnFormSchema)} />
    </>
  ),
};

export const SectionListAndCustomSection: Story = {
  render: () => {
    const [allowSubmission, setAllowSubmission] = useState(true);
    const scs: FormSchema = singleColumnSchema;
    const oldSubmit = scs.onSubmit;

    scs.onSubmit = (data: Record<string, unknown>, form?: Form) => {
      if (oldSubmit) {
        oldSubmit(data, form);
      }
      setAllowSubmission(false);
    };
    scs.allowSubmission = allowSubmission;

    return (
      <>
        <FormsSourceCodeLink
          link={
            "https://stash.fiskeridirektoratet.no/projects/COMMON/repos/fdir-react/browse/src/forms/src/stories/schemas/SingleColumnForm.ts"
          }
        />
        <SingleColumnForm form={new Form(scs)} />;
      </>
    );
  },
};
