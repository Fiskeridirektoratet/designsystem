import type { ReactNode } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";

import { IconWrapper } from "@fdir-react/components/assets/icons/IconWrapper";

export interface MetaDataV1Props {
  /** Tekst som ligger til venstre */
  label: string;
  /** Tekst som ligger til høgre */
  content?: ReactNode;
  /** Beskriver hva content skal være en link til */
  href?: string;
  /** Overskriver href funskjonalitet */
  onClick?: (event?: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
  /** Ikon som vises til venstre for label */
  icon?: (props: BaseIconProps<string>) => React.JSX.Element;
}

const handleOnClick = (
  e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  onClick?: (event?: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void,
) => {
  if (onClick) {
    e.preventDefault();
    onClick(e);
  }
};

/**
 * Figma lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=46619-22221&m=dev *
 *
 *  MetaData brukes til å vise metadataer, frister og annen metainformasjon for søknader og rapporter.
 *  I utgangspunktet er det mulig å skrive egne tekster men disse bør/skal dog være konkrete og så korte som mulig.
 */

export const MetaDataV1 = ({ content, label, href, onClick, icon }: MetaDataV1Props) => (
  <div className="fdir-metadata">
    <div className="fdir-metadata__label-container">
      {icon && <IconWrapper source={icon} variant="disabled-light" />}
      <div className="fdir-metadata__label">{label}</div>
    </div>
    {href || onClick ? (
      <a
        href={href}
        onClick={(e) => handleOnClick(e, onClick)}
        className="fdir-metadata__content fdir-metadata__content--href"
      >
        {content}
      </a>
    ) : (
      <div className="fdir-metadata__content">{content}</div>
    )}
  </div>
);
