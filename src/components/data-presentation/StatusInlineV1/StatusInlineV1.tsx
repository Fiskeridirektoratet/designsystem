import {
  StatusColorIcon,
  StatusInlineIcon,
} from "@fdir-react/components/data-presentation/StatusInlineV1/StatusInlineIcon";

export type colorType = "blue" | "purple" | "green" | "yellow" | "red" | "gray";
export type iconType = "calendar" | "time" | "accepted" | "declined" | "id" | "edited";

interface StatusBaseProps {
  /** Innhold som vises alene eller sammen med et ikon */
  content: string | Date;
  /** Valgfri posisjon for ikonet, default verdi er venstre */
  iconPosition?: "left" | "right" | "none";
}

interface StatusInlineCalendarProps extends StatusBaseProps {
  /** Hvilket ikon som skal vises med statusen */
  icon: iconType;
}

interface StatusInlineColorProps extends StatusBaseProps {
  /** Hvilken indikatoren ved statusen skal ha */
  color: colorType;
}

export type StatusInlineProps =
  | StatusBaseProps
  | StatusInlineColorProps
  | StatusInlineCalendarProps;

const isColorProps = (props: StatusInlineProps): props is StatusInlineColorProps =>
  Object.hasOwn(props, "color");

const isCalendarProps = (props: StatusInlineProps): props is StatusInlineCalendarProps =>
  Object.hasOwn(props, "icon");

const minTwoDigits = (num: number): string => (num < 10 ? "0" : "") + num;

const formatDate = (date: Date): string =>
  date ? `${minTwoDigits(date.getDate())}.${minTwoDigits(date.getMonth() + 1)}` : "Ugyldig dato";

const statusIcon = (props: StatusInlineProps) => {
  if (isColorProps(props)) {
    return <StatusColorIcon color={props.color} />;
  }
  if (isCalendarProps(props)) {
    return <StatusInlineIcon icon={props.icon} />;
  }
  return undefined;
};

/**
 * <h2>Retningslinjer for StatusInlineV1
 *
 * Disse komponentene brukes til å vise statuser og annen metainformasjon for søknader og rapporter. Hovedbruken er i listeelementer (Link Panel og List Panel), men disse kan også brukes andre steder der det passer.
 *
 * Status brukes for å angi ulike statuser og frister for søknader.
 * Info krever litt mer oppmerksomhet i utforming, da disse har et mer individuelt budskap.
 * Grade brukes spesifikt for å vise tilstandskarakter for miljørapporter. (Bare i arkiv?)
 *
 * Tekstene for tilstandskarakter er faste, men for de andre pillene er det i utgangspunktet mulig å skrive egne tekster. Disse bør/skal dog være konkrete og så korte som mulig.
 *
 * Figma: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35799-4608&m=dev
 * */

export const StatusInlineV1 = (props: StatusInlineProps) => {
  const { content, iconPosition } = props;

  const coercedContent = content instanceof Date ? formatDate(content) : String(content);

  const icon = statusIcon(props);

  return (
    <div className="fdir-status-inline">
      {(!iconPosition || iconPosition === "left") && icon}
      {coercedContent}
      {iconPosition === "right" && icon}
    </div>
  );
};
