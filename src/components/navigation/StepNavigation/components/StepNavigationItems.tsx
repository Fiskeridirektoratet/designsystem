import type { ReactNode } from "react";
import React from "react";

import clsx from "clsx";

import type { Step } from "../StepNavigation";

import {
  AddNew,
  CheckActive,
  CheckPassive,
  DownwardArrow,
  WarningActive,
  WarningPassive,
} from "./StepNavigationIcons";

const ItemLabel = (
  label: React.ReactNode | React.ReactElement | React.ReactPortal,
  disabled?: boolean,
) => (
  <span aria-disabled={disabled} className="item-label">
    {label}
  </span>
);

const SubNavIcon = (
  index: number,
  currentStep: number,
  highestStep: number,
  validated: boolean,
  showInvalidPages = false,
  isAddNew = false,
  isActive = false,
): ReactNode => {
  const selectedStep = index === currentStep;

  if (isAddNew) {
    return <AddNew label="Legg til" className="add-new-circle add-new-path" />;
  }

  if (isActive) {
    if (validated) {
      return <CheckActive label="Understeg fullført" className="fdir-navigation-steps__sub-icon" />;
    }
    return (
      <span
        className="fdir-navigation-steps__sub-icon pending active"
        aria-label="Aktivt understeg"
        role="link"
      />
    );
  }

  if (index <= highestStep) {
    if (validated) {
      return (
        <CheckPassive label="Understeg fullført" className="fdir-navigation-steps__sub-icon" />
      );
    }

    if (showInvalidPages && !selectedStep) {
      return (
        <WarningPassive
          className="fdir-navigation-steps__sub-icon warning"
          label="Noe ved dette steget er feil"
        />
      );
    }
  }

  return (
    <span className="fdir-navigation-steps__sub-icon pending" aria-label="Understeg" role="link" />
  );
};

const NavIcon = (
  index: number,
  currentStep: number,
  highestStep: number,
  validated: boolean,
  showInvalidPages = false,
): ReactNode => {
  const selectedStep = index === currentStep;

  if (index <= highestStep) {
    if (validated) {
      return (
        <CheckPassive
          className="fdir-navigation-steps__done-icon"
          label="Alt ved dette steget er riktig"
        />
      );
    }

    if (showInvalidPages && !selectedStep) {
      return (
        <WarningPassive
          className="fdir-navigation-steps__warning-icon"
          label="Noe ved dette steget er feil"
        />
      );
    }
  }
  if (index === currentStep) {
    if (validated) {
      return (
        <CheckActive
          className="fdir-navigation-steps__done-icon"
          label="Alt ved dette steget er riktig"
        />
      );
    }
    if (showInvalidPages && !selectedStep) {
      return (
        <WarningActive
          className="fdir-navigation-steps__warning-icon"
          label="Noe ved dette steget er feil"
        />
      );
    }
  }

  return false;
};

export type NavItemProps = {
  step: Step;
  index: number;
  currentStep: number;
  highestStep: number;
  stepsLength: number;
  allowFutureNav: boolean;
  showInvalidPages: boolean;
  /** Step number: the number for main steps (in circles) */
  stepNumber?: number;
  focused: boolean;
};

export const NavItem = ({
  step,
  index,
  currentStep,
  stepsLength,
  allowFutureNav,
  showInvalidPages,
  stepNumber,
  highestStep,
  focused,
}: NavItemProps) => {
  const { isSubStep, addNewSub, key, validated, label } = step;

  const isNavigable = () => {
    if (!step.onClick) {
      return false;
    }
    if (addNewSub) {
      return true;
    }
    return allowFutureNav ? index !== currentStep : index < currentStep;
  };
  const classList = isSubStep
    ? clsx(
        "fdir-navigation-steps__sub-item fdir-navigation-steps__label",
        "fdir-navigation-steps__sub",
        { "fdir-navigation-steps__sub-add": addNewSub },
        { "fdir-navigation-steps__active": index === currentStep },
        { "fdir-navigation-steps__done": index < currentStep },
        { clickable: isNavigable() && !step.disabled },
        { disabled: step.disabled },
        { "fdir-navigation-steps__item__focused": focused && index === currentStep },
      )
    : clsx(
        "fdir-navigation-steps__item fdir-navigation-steps__label",
        { "fdir-navigation-steps__active": index === currentStep },
        { "fdir-navigation-steps__done": index < currentStep },
        { clickable: isNavigable() && !step.disabled },
        { disabled: step.disabled },
        { "fdir-navigation-steps__item__focused": focused && index === currentStep },
      );

  return (
    <li
      key={key}
      className={classList}
      role="tab"
      onClick={isNavigable() && step?.onClick ? step.onClick : () => {}}
      onKeyDown={(e) => {
        if (e.key === "Enter" && isNavigable() && step?.onClick) {
          step.onClick();
        }
      }}
      aria-selected={index === currentStep}
      tabIndex={-1}
    >
      {!isSubStep && (
        <div className="fdir-navigation-steps__item__arrow-aligner padding-main">
          <div
            className="fdir-navigation-steps__item__step-number"
            aria-label={`${stepNumber}: hovedsteg nummer ${stepNumber}`}
            role="link"
          >
            {stepNumber}
            {step.disabled || NavIcon(index, currentStep, highestStep, validated, showInvalidPages)}
          </div>
        </div>
      )}
      {DownwardArrow(stepsLength, index, false)}
      {isSubStep && (
        <>
          <div className="fdir-navigation-steps__item__arrow-aligner padding-sub">
            {SubNavIcon(
              index,
              currentStep,
              highestStep,
              validated,
              showInvalidPages,
              addNewSub,
              index === currentStep,
            )}
          </div>
          {!addNewSub && DownwardArrow(stepsLength, index, true)}
          {addNewSub && DownwardArrow(stepsLength, index, false)}
        </>
      )}
      {ItemLabel(label, step.disabled)}
    </li>
  );
};

// todo: might be an issue with current Tab and index matching whilst on the "Add New" tab, still need to look into how the tabs will be rendered out though
