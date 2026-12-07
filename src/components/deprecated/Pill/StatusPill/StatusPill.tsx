import type { colorType } from "@fdir-react/components/data-presentation";

import { IconWrapper } from "@fdir-react/components/assets";
import { Pill } from "@fdir-react/components/assets/graphics/Pill";
import { CalendarSmall } from "@fdir-react/components/assets/icons/base";

interface StatusPillBaseProps {
  content: string | Date;
  iconPosition?: "right" | "none";
}

interface StatusCalendarPillProps extends StatusPillBaseProps {
  calendar: true;
}

interface StatusColorPillProps extends StatusPillBaseProps {
  color: Exclude<colorType, "gray">;
}

export type StatusPillProps = StatusColorPillProps | StatusCalendarPillProps;

const isCalendarProps = (props: StatusPillProps): props is StatusCalendarPillProps =>
  Object.hasOwn(props, "calendar");

const minTwoDigits = (num: number): string => (num < 10 ? "0" : "") + num;

const formatDate = (date: Date): string =>
  date ? `${minTwoDigits(date.getDate())}.${minTwoDigits(date.getMonth() + 1)}` : "Ugyldig dato";

/**
 * @deprecated
 * Will be replaced by upcoming `Status` component.
 * @see https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35799-4608&m=dev
 */
export const StatusPill = (props: StatusPillProps) => {
  const { content, iconPosition } = props;

  const coercedContent = content instanceof Date ? formatDate(content) : String(content);

  const icon = isCalendarProps(props) ? (
    <IconWrapper source={CalendarSmall} />
  ) : (
    <Pill color={props.color} />
  );

  return (
    <div className="fdir-pill fdir-status-pill">
      {!iconPosition && icon}
      {coercedContent}
      {iconPosition === "right" && icon}
    </div>
  );
};
