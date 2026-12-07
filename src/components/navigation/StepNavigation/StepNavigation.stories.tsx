import { action } from "storybook/actions";

import { StepNavigation } from "./StepNavigation";

export default {
  title: "Navigation/StepNavigation",
  component: StepNavigation,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=23630-10262&t=wCHfQRqKni0P6eZc-4",
    },
  },
};

const Steps = {
  args: {
    steps: [
      { key: 0, label: "Step One", validated: false, onClick: action("Go to Section 1") },
      {
        key: 1,
        label: "Sub step 1",
        validated: true,
        onClick: action("Go to Sub step 1"),
        isSubStep: true,
      },
      {
        key: 2,
        label: "Sub step 2",
        validated: false,
        onClick: action("Go to Sub step 2"),
        isSubStep: true,
      },
      {
        key: 3,
        label: "Sub step 3",
        validated: true,
        onClick: action("Go to Sub step 3"),
        isSubStep: true,
      },
      {
        key: 4,
        label: "Add New",
        validated: true,
        onClick: action("Add New Sub Step"),
        isSubStep: true,
        addNewSub: true,
      },
      { key: 5, label: "Step Two", validated: false, onClick: action("Go to Section 2") },
      { key: 6, label: "Step Three", validated: true, onClick: action("Go to Section 3") },
      { key: 7, label: "Step Four", validated: false, onClick: action("Go to Section 4") },
    ],
  },
  argTypes: {
    currentStep: {
      control: { type: "range", min: 0, max: 7 },
    },
  },
};

export const Default = {
  args: {
    ...Steps.args,
    currentStep: 5,
    allowFutureNav: true,
    compact: false,
    showInvalidPages: true,
  },
  argTypes: { ...Steps.argTypes },
};
