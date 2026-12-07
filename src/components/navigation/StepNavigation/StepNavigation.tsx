import type { ReactElement } from "react";
import { useEffect, useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { CollapseVertical, ExpandVertical } from "@fdir-react/icons";
import clsx from "clsx";

import { useMediaQueries } from "../../../hooks";
import { NavItem } from "./components/StepNavigationItems";

export type Step = {
  key: string | number;
  label: string;
  validated: boolean;
  onClick?: () => void;
  isHeaderPage?: boolean;
  isSubStep?: boolean;
  addNewSub?: boolean;
  disabled?: boolean;
};
export interface StepNavigationProps {
  steps: Step[];
  currentStep: number;
  highestStep?: number;
  allowFutureNav?: boolean;
  compact?: boolean;
  showInvalidPagesFromLastPage?: boolean;
}

const ARROW_UP = "ArrowUp";
const ARROW_DOWN = "ArrowDown";
const ENTER = "Enter";
const SPACE = "Space";

/**
 * <h2>Retningslinjer for stegnavigasjon</h2>
 *
 * Viser progresjonen i en flyt, og brukes til å vise og navigere de ulike stegene i forskjellige skjema. Aktivt steg er ikke klikkbart og trenger derfor ikke en hover state. Siste steg peker ikke videre til noe og har derfor ikke en pil som som følge.
 *
 * Skjemaene autolagres etter 4-5 sekunder. Brukeren kan navigere frem og tilbake i skjema,
 * og skal ikke få feilmelding for manglende utfylte obligatoriske felter og/eller steg før hen forsøker å sende inn skjemaet.
 *
 * Når denne åpnes på mobil er det ønskelig at siden skroller slik at dette elementet vises fra toppen av viewport. Komponeneten legger seg ikke over annet innhold, men dytter resten av innholdet ned. Skal en legge til steg på mobil bør oppførselen være at trekkspillet lukkes med navnet på nytt steg valgt.
 */
export const StepNavigation = ({
  steps,
  currentStep,
  highestStep,
  allowFutureNav = false,
  compact = false,
  showInvalidPagesFromLastPage = true,
}: StepNavigationProps): ReactElement => {
  const { isMobile } = useMediaQueries();
  const useCompact = isMobile || compact;
  const [stepMinimized, minimizeStep] = useState(true);
  const highestPageStep = highestStep ?? currentStep;
  const stepsLength = steps.length;
  const showInvalidPages = showInvalidPagesFromLastPage && currentStep <= highestPageStep;

  const [focused, setFocused] = useState(false);
  const [cursorIndex, setCursorIndex] = useState(steps.length - 1);

  const moveFocus = (val: number) => {
    let newIndex = cursorIndex;
    const max = steps.length - 1;

    const iterate = () => {
      newIndex += val;
      if (newIndex < 0) {
        newIndex = max;
      }
      if (newIndex > max) {
        newIndex = 0;
      }
    };
    iterate();
    let tries = 0;
    while (tries < steps.length && (steps[newIndex].disabled || newIndex === currentStep)) {
      tries += 1;
      iterate();
    }
    if (!steps[newIndex]) {
      return;
    }
    setCursorIndex(newIndex);
  };

  useEffect(() => {
    // This moves focus to the first valid position, because focus starts at steps.length - 1
    moveFocus(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onArrowDown = (e: KeyboardEvent) => {
      moveFocus(e.code === ARROW_DOWN ? 1 : -1);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (![ARROW_UP, ARROW_DOWN, ENTER, SPACE].includes(e.code)) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();

      if ([ARROW_UP, ARROW_DOWN].includes(e.code)) {
        onArrowDown(e);
      }
      if ([ENTER, SPACE].includes(e.code)) {
        steps[cursorIndex].onClick?.();
      }
    };

    window.removeEventListener("keydown", onKeyDown);
    if (focused) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focused, currentStep, cursorIndex]);

  const getStepNumber = (position: number) => {
    let stepNumber = 0;
    for (let index = 0; index <= position; index += 1) {
      if (!steps[index].isSubStep) {
        stepNumber += 1;
      }
    }
    return stepNumber;
  };

  const stepItems = steps.map((tab, index) =>
    NavItem({
      step: tab,
      index: tab.isHeaderPage ? steps.findIndex((v, i) => i > index && !v.isSubStep) - 1 : index,
      currentStep,
      highestStep: highestPageStep,
      stepsLength,
      allowFutureNav,
      showInvalidPages,
      stepNumber: !tab.isSubStep ? getStepNumber(index) : undefined,
      focused: focused && cursorIndex === index,
    }),
  );

  if (useCompact) {
    return (
      <nav aria-label="secondary" className="fdir-navigation-compact">
        <ol
          className={clsx("fdir-navigation-steps__list", "fdir-navigation-steps__compact", {
            "fdir-navigation-steps__compact-minimized": stepMinimized,
          })}
          role="tablist"
          tabIndex={0}
          onClick={() => minimizeStep(!stepMinimized)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              minimizeStep(!stepMinimized);
            }
          }}
        >
          {stepItems}
        </ol>
        <div
          className="fdir-navigation-compact-icon"
          onClick={() => minimizeStep(!stepMinimized)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              minimizeStep(!stepMinimized);
            }
          }}
          role="button"
          tabIndex={0}
          aria-expanded={!stepMinimized}
        >
          {stepMinimized ? (
            <IconWrapper source={ExpandVertical} ariaHidden={false} />
          ) : (
            <IconWrapper source={CollapseVertical} ariaHidden={false} />
          )}
        </div>
      </nav>
    );
  }

  return (
    <nav aria-label="secondary">
      <ol
        className="fdir-navigation-steps__list"
        role="tablist"
        tabIndex={0}
        onFocus={() => {
          setFocused(true);
        }}
        onBlur={() => {
          setFocused(false);
        }}
      >
        {stepItems}
      </ol>
    </nav>
  );
};
