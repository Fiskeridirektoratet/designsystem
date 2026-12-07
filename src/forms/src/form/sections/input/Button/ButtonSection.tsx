import type { PrimaryButtonProps } from "@fdir-react/index";

import type { InputOption } from "../../../structure";
import type SectionProps from "../../types";

import { formatSectionMessage } from "../../../../utils/i18n";
import { getElementId } from "../../../../utils/objectUtils";
import Btn from "./ButtonElement";

const ButtonSection = ({ section, form }: SectionProps): React.JSX.Element => {
  if (section.name && section?.input?.options) {
    const optionsList = section.input.options.map((option: InputOption) => ({
      key: option.key,
      label: formatSectionMessage(form, section, option.label),
      value: option.value,
      title: option?.props?.title,
      type: option?.props?.type as PrimaryButtonProps["type"],
      disabled: option?.props?.disabled as boolean,
      onClick: option?.props?.onClick as PrimaryButtonProps["onClick"],
      variant: option?.props?.variant as PrimaryButtonProps["variant"],
      href: option?.props?.href as string,
      id: getElementId("button", option.key),
    }));

    return <Btn options={optionsList} inputProps={section.input?.props ?? {}} />;
  }
  return <div />;
};

export default ButtonSection;
