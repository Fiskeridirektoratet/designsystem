import type { ReactElement, MouseEventHandler } from "react";
import React, { useRef } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";

import { IconWrapper } from "@fdir-react/components/assets";
import { WaveLoader } from "@fdir-react/components/feedback";
import clsx from "clsx";

interface LabelProps {
  /** Hold knappeteksten så kort som mulig. */
  label: string;
  /** Skal knappen ha et ikon? Husk å bruke small varianten av ikon */
  icon?: (props: BaseIconProps<string>) => React.JSX.Element;
}

interface IconProps {
  /** Skal knappen ha et ikon? Husk å bruke small varianten av ikon */
  icon: (props: BaseIconProps<string>) => React.JSX.Element;
  /** Hold knappeteksten så kort som mulig. */
  label?: string;
}

export type SecondaryButtonProps = (LabelProps | IconProps) & {
  /** Aria Props for label */
  ariaProps?: { "aria-label": string };
  /** Classname for å overstyre css */
  className?: string;
  /** Skal knappen bruke dark styling? */
  darkMode?: boolean;
  /** Skal knappen bruke disabled styling? */
  disabled?: boolean;
  /** Skal knappen bruke ghost styling (ingen border)? */
  ghost?: boolean;
  /** Href value if link. */
  href?: string;
  /** Skal urlen åpnes i ny fane? Default: false */
  openInNewTab?: boolean;
  /** Download value if link. */
  download?: string;
  /** Hvilken side skal ikonet være på? Default: venstre */
  iconLeft?: boolean;
  /** Button id. */
  id?: string;
  /** Viser loader i stedet for tekst */
  isLoading?: boolean;
  /** Angir rød ramme for å advare mot en handling. */
  negative?: boolean;
  /** Called when button is clicked. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Type choice between:
   * button - requires onClick event
   * submit - Submit form
   * reset - Reset form
   */
  type?: "button" | "submit" | "reset";
};

/**
 * @deprecated
 * Will be replaced by upcoming {@link ButtonV1} component.
 *
 * @see https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=19497-13536&mode=dev
 */
export const SecondaryButton = ({
  ariaProps,
  className,
  darkMode = false,
  disabled,
  ghost,
  href,
  openInNewTab,
  download,
  icon,
  iconLeft = true,
  id,
  isLoading,
  label,
  negative,
  onClick,
  type,
}: SecondaryButtonProps): ReactElement => {
  const classes = clsx(
    "fdir-secondary-button",
    { "fdir-secondary-button--disabled": disabled || isLoading },
    { "fdir-secondary-button--icon-placement-left": icon && iconLeft },
    { "fdir-secondary-button--icon-placement-right": icon && !iconLeft },
    { "fdir-secondary-button--no-label": !label },
    { "fdir-secondary-button--ghost": ghost },
    { "fdir-secondary-button--dark": darkMode },
    { "fdir-secondary-button--light": !darkMode },
    { "fdir-secondary-button--negative": negative },
    { "fdir-secondary-button--loading": isLoading },
    className,
  );
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    if (onClick) {
      onClick(event);
    }
    if (btnRef.current) {
      btnRef.current.blur();
    }
  };

  const content = (
    <>
      {label && <span>{label}</span>}
      {icon && (
        <IconWrapper
          source={icon}
          variant={(() => {
            if (darkMode) {
              return disabled ? "disabled-dark" : "dark";
            } else {
              return disabled ? "disabled-light" : "light";
            }
          })()}
        />
      )}
    </>
  );

  return href ? (
    <a
      id={id}
      className={classes}
      href={!disabled && !isLoading ? href : undefined}
      download={download}
      target={openInNewTab ? "_blank" : undefined}
      rel={openInNewTab ? "noopener noreferrer nofollow" : undefined}
      {...ariaProps}
    >
      {isLoading ? <WaveLoader /> : content}
    </a>
  ) : (
    <button
      id={id}
      className={classes}
      disabled={disabled || isLoading}
      ref={btnRef}
      onClick={!disabled ? handleClick : undefined}
      type={type}
      {...ariaProps}
    >
      {isLoading ? <WaveLoader /> : content}
    </button>
  );
};
