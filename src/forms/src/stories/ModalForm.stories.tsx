import type { ComponentProps } from "react";
import React, { useState } from "react";

import type { ModalHandles } from "@fdir-react/index";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { CallToActionButtonV1 } from "@fdir-react/components/buttons";

import type { FormSchema } from "../form/structure";

import ModalForm from "../form/ModalForm";
import { Form } from "../form/structure";
import { FormsSourceCodeLink } from "./form.stories.utils";
import { modalFormSchema } from "./schemas";

type StoryArgs = Omit<ComponentProps<typeof ModalForm>, "form">;

const meta = {
  title: "Forms/ModalForm",
  component: ModalForm,
} satisfies Meta<typeof ModalForm>;

export default meta;
type Story = StoryObj<StoryArgs>;

const ModalFormWithHooks = (schema: FormSchema) => {
  const ref = React.useRef<ModalHandles>(null);

  return (
    <div>
      <CallToActionButtonV1 label="Åpne modal skjema" onClick={() => ref.current?.showModal()} />
      <ModalForm form={new Form(schema)} ref={ref} />
    </div>
  );
};

export const Default: Story = {
  render: () => {
    const [allowSubmission, setAllowSubmission] = useState(true);
    const bfs: FormSchema = { ...modalFormSchema };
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
            "https://stash.fiskeridirektoratet.no/projects/COMMON/repos/fdir-react/browse/src/forms/src/stories/schemas/ModalFormForm.ts"
          }
        />
        {ModalFormWithHooks(bfs)}
      </>
    );
  },
};
