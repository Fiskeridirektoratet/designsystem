import type { ReactElement } from "react";

import type { PrimaryButtonProps } from "@fdir-react/index";

import { PrimaryButton } from "@fdir-react/index";

interface FormBtnProps {
  inputProps: Record<string, unknown>;
  options: (PrimaryButtonProps & { key: string })[];
}

const Btn = (props: FormBtnProps): ReactElement => (
  <>
    {props.options.map((option) => (
      <PrimaryButton
        id={option.id}
        key={option.key}
        label={option.label}
        href={option.href}
        onClick={option.onClick as (...args: unknown[]) => unknown}
        variant={option.variant}
        type={option.type}
        disabled={option.disabled as boolean}
        {...props.inputProps}
      />
    ))}
  </>
);

export default Btn;
