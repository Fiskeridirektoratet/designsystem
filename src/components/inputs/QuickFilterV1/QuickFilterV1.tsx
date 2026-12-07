import type { MouseEventHandler, PropsWithChildren, ReactElement } from "react";
import React, { Children, cloneElement, isValidElement, useEffect, useState } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";
import type { ButtonV1Props } from "@fdir-react/components/buttons";

import { ButtonV1 } from "@fdir-react/components/buttons";
import { Separator } from "@fdir-react/components/layout";

import type { CollectionCategoryProps } from "./CollectionCategory";

import { CollectionCategory } from "./CollectionCategory";

enum FilterState {
  Undefined = -2,
  NoneSelected = -1,
}

export type QuickFilterProps = {
  /** Tekst som vises på den øverste knappen som slår av filteret */
  label: string;
  /** Valgfri ikon som vises til venstre for knappe teksten */
  icon?: (props: BaseIconProps<string>) => React.JSX.Element;
  /** onClick event som skjer når en trykker på QuickFilterV1 sinn knapp */
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  ariaLabel?: string;
};

/**
Figma lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=39449-22707&node-type=section&m=dev

  Elementene i filterlisten er Buttons vist i Ghost-variant.
  Disse filterne kan vises med eller uten ledende ikon, men ikke en blanding av disse.
  Mellom hvert filter er det 4 piksler. Jo mindre annet tilsier et mer fornuftig utgangspunkt,
  så vises “Alle [det listen består av]” som default, valgt filter - Ghost-variant i Active-state.
  Denne komponenten støtter kategorier som kan minimeres og ekspanderes igjen. Kategorinavnet skrives i tekststilen Category.
  Dersom kategorier er aktuelt vises det en skillelinje etter første filter,
  som er “Alle [det listen består av]” og første kategori. Det er 8 piksler over og under denne skillelinjen,
  som er det samme som paddingen i alle kantene på komponenten. Mellom siste filter i en kategori og neste kategori er den 16 piksler.
 */

export const QuickFilterV1 = ({
  children,
  ariaLabel,
  label,
  icon,
  onClick,
}: PropsWithChildren<QuickFilterProps>): ReactElement => {
  const [activeIndex, setActiveIndex] = useState(FilterState.Undefined);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const isButtonV1 = (obj: any): obj is ReactElement<ButtonV1Props> =>
    isValidElement(obj) && obj.type === ButtonV1;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const isCollectionCategory = (obj: any): obj is ReactElement<CollectionCategoryProps> =>
    isValidElement(obj) && obj.type === CollectionCategory;

  let currentIndex = 0;

  const enhancedChildren = Children.toArray(children).map((child) => {
    const childIndex = currentIndex;
    if (isButtonV1(child)) {
      const clone = cloneElement(child, {
        onClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
          setActiveIndex(childIndex);
          if (child.props.onClick) {
            child.props.onClick(e);
          }
        },
        isActive: childIndex === activeIndex,
        ghost: true,
      });

      if (child.props.isActive && activeIndex === FilterState.Undefined) {
        setActiveIndex(childIndex);
      }

      currentIndex++;

      return clone;
    } else if (isCollectionCategory(child)) {
      const validGrandChildren = Children.toArray(child.props.children).filter(
        (grandChild): grandChild is ReactElement<ButtonV1Props> =>
          isValidElement(grandChild) && grandChild.type === ButtonV1,
      );
      const firstGrandChildIndex = currentIndex;
      const enhancedGrandChildren = Children.toArray(validGrandChildren).map((grandChild) => {
        const grandChildIndex = currentIndex;
        if (isButtonV1(grandChild)) {
          const clone = cloneElement(grandChild, {
            onClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
              setActiveIndex(grandChildIndex);
              if (grandChild.props.onClick) {
                grandChild.props.onClick(e);
              }
            },
            isActive: grandChildIndex === activeIndex,
            ghost: true,
          });

          if (grandChild.props.isActive && activeIndex === FilterState.Undefined) {
            setActiveIndex(grandChildIndex);
          }

          currentIndex++;

          return clone;
        }

        return grandChild;
      });

      return cloneElement(child, {
        isOpen:
          (activeIndex >= firstGrandChildIndex && activeIndex < currentIndex) || child.props.isOpen,
        children: enhancedGrandChildren,
      });
    }

    return child;
  });

  useEffect(() => {
    if (activeIndex === FilterState.Undefined) {
      setActiveIndex(FilterState.NoneSelected);
    }
  }, [activeIndex]);

  return (
    <div className="fdir-quick-filter" role="group" aria-label={ariaLabel}>
      <div className="fdir-quick-filter__button">
        <ButtonV1
          isActive={activeIndex === FilterState.NoneSelected}
          onClick={(e) => {
            setActiveIndex(FilterState.NoneSelected);
            if (onClick) {
              onClick(e);
            }
          }}
          ghost
          label={label}
          icon={icon}
        />
      </div>

      <Separator level="h1" />
      <div className="fdir-quick-filter__children-container">{enhancedChildren}</div>
    </div>
  );
};
