import type { ReactElement } from "react";

import type { Color } from "@fdir-react/types/color";

import type { BaseIconProps, IconMode } from "./types";

import * as currentIcons from "./base";
import * as deprecatedIcons from "./base/deprecated";

const icons = {
  ...currentIcons,
  ...deprecatedIcons,
};

type IconElement = "primary" | "secondary";

function getColorForMode(mode: IconMode, element: IconElement) {
  if (mode === "light" || !mode) {
    if (element === "primary") {
      return "#14406B";
    } else {
      return "white";
    }
  } else if (element === "primary") {
    return "white";
  } else {
    return "#14406B";
  }
}

export type AvailableIconName = keyof typeof icons;
type IconCollection = Partial<
  Record<AvailableIconName, <T extends string>(props: BaseIconProps<T>) => ReactElement>
>;

const defaultIcons: IconCollection = {
  Add: icons.Add,
  AddPerson: icons.AddPerson,
  Anchor: icons.Anchor,
  ArrowLeft: icons.ArrowLeft,
  ArrowRight: icons.ArrowRight,
  Attachment: icons.Attachment,
  Attention: icons.Attention,
  BForm: icons.BForm,
  Biomass: icons.Biomass,
  Boat: icons.Boat,
  Briefcase: icons.Briefcase,
  Calendar: icons.Calendar,
  Cancel: icons.Cancel,
  CForm: icons.CForm,
  Check: icons.Check,
  ChevronLeft: icons.ChevronLeft,
  ChevronRight: icons.ChevronRight,
  ChevronUp: icons.ChevronUp,
  ChevronDown: icons.ChevronDown,
  Clear: icons.Clear,
  CollapseHorizontal: icons.CollapseHorizontal,
  CollapseVertical: icons.CollapseVertical,
  Columns: icons.Columns,
  Comment: icons.Comment,
  Company: icons.Company,
  Conditions: icons.Conditions,
  Copy: icons.Copy,
  Current: icons.Current,
  Decrease: icons.Decrease,
  Delete: icons.Delete,
  Download: icons.Download,
  Edit: icons.Edit,
  Enlarge: icons.Enlarge,
  Escape: icons.Escape,
  ExpandHorizontal: icons.ExpandHorizontal,
  ExpandVertical: icons.ExpandVertical,
  Export: icons.Export,
  ExternalLink: icons.ExternalLink,
  ExternalLink2: icons.ExternalLink2,
  File: icons.File,
  Filter: icons.Filter,
  Fish: icons.Fish,
  FishInformation: icons.FishInformation,
  Form: icons.Form,
  Forward: icons.Forward,
  Hamburger: icons.Hamburger,
  History: icons.History,
  Hide: icons.Hide,
  Home: icons.Home,
  Increase: icons.Increase,
  Info: icons.Info,
  JointFishing: icons.JointFishing,
  Land: icons.Land,
  List: icons.List,
  Loading: icons.Loading,
  Location: icons.Location,
  LogOut: icons.LogOut,
  More: icons.More,
  Note: icons.Note,
  NotificationOn: icons.NotificationOn,
  NotificationOff: icons.NotificationOff,
  Person: icons.Person,
  PopOut: icons.PopOut,
  Print: icons.Print,
  Price: icons.Price,
  Question: icons.Question,
  Radar: icons.Radar,
  Research: icons.Research,
  Sea: icons.Sea,
  Search: icons.Search,
  Send: icons.Send,
  Settings: icons.Settings,
  SettingsFilter: icons.SettingsFilter,
  Share: icons.Share,
  Show: icons.Show,
  Sort: icons.Sort,
  Tags: icons.Tags,
  Task: icons.Task,
  Time: icons.Time,
  Upload: icons.Upload,
  User: icons.User,
  Verdict: icons.Verdict,
  VerticalDragHandle: icons.VerticalDragHandle,
  Warning: icons.Warning,
} as const;

/**
 * @deprecated export will be removed in later major version.
 * Only exists for backwards compatibility.
 */
export { defaultIcons as IconNames };

const mobileIcons: IconCollection = {
  Add: icons.AddSmall,
  Anchor: icons.AnchorSmall,
  ArrowLeft: icons.ArrowLeftSmall,
  ArrowRight: icons.ArrowRightSmall,
  Attachment: icons.AttachmentSmall,
  Attention: icons.AttentionSmall,
  BForm: icons.BFormSmall,
  Boat: icons.BoatSmall,
  Calendar: icons.CalendarSmall,
  Cancel: icons.CancelSmall,
  CForm: icons.CFormSmall,
  Check: icons.CheckSmall,
  ChevronLeft: icons.ChevronLeftSmall,
  ChevronRight: icons.ChevronRightSmall,
  ChevronUp: icons.ChevronUpSmall,
  ChevronDown: icons.ChevronDownSmall,
  CollapseHorizontal: icons.CollapseHorizontalSmall,
  CollapseVertical: icons.CollapseVerticalSmall,
  Comment: icons.CommentSmall,
  Company: icons.CompanySmall,
  Copy: icons.CopySmall,
  Current: icons.CurrentSmall,
  Decrease: icons.DecreaseSmall,
  Delete: icons.DeleteSmall,
  Edit: icons.EditSmall,
  ExpandHorizontal: icons.ExpandHorizontalSmall,
  ExpandVertical: icons.ExpandVerticalSmall,
  ExternalLink: icons.ExternalLinkSmall,
  ExternalLink2: icons.ExternalLink2Small,
  Filter: icons.FilterSmall,
  Fish: icons.FishSmall,
  Forward: icons.ForwardSmall,
  Here: icons.Here,
  History: icons.HistorySmall,
  Home: icons.HomeSmall,
  Increase: icons.IncreaseSmall,
  Info: icons.InfoSmall,
  List: icons.ListSmall,
  Location: icons.LocationSmall,
  More: icons.MoreSmall,
  Note: icons.NoteSmall,
  NotificationOn: icons.NotificationOnSmall,
  NotificationOff: icons.NotificationOffSmall,
  Person: icons.PersonSmall,
  Print: icons.PrintSmall,
  ProgressSmall: icons.ProgressSmall,
  Price: icons.PriceSmall,
  Question: icons.QuestionSmall,
  Refresh: icons.RefreshSmall,
  Reset: icons.ResetSmall,
  Research: icons.ResearchSmall,
  Send: icons.SendSmall,
  Settings: icons.SettingsSmall,
  SettingsFilter: icons.SettingsFilterSmall,
  Task: icons.TaskSmall,
  Sort: icons.SortSmall,
  Time: icons.TimeSmall,
  Verdict: icons.VerdictSmall,
  Warning: icons.WarningSmall,
} as const;

/**
 * @deprecated export will be removed in later major version.
 * Only exists for backwards compatibility.
 */
export { mobileIcons as IconNamesSmall };

interface IconProps<T extends string> extends Partial<BaseIconProps<T>> {
  name: keyof typeof defaultIcons;
  className?: string;
  mobile?: boolean;
  primaryColor?: Color<T>;
  secondaryColor?: Color<T>;
}

/**
 * @deprecated
 * Deprecated because it does not allow tree shaking icons.
 * Use icon component in conjunction with `IconWrapper` instead.
 */
export function Icon<T extends string>({
  name,
  mobile = false,
  mode = "light",
  ariaLabel,
  className,
  primaryColor,
  secondaryColor,
}: IconProps<T>) {
  const Component = mobile ? mobileIcons[name] : defaultIcons[name];
  if (!Component) {
    return <></>;
  }

  return (
    <Component
      mode={mode}
      primaryColor={primaryColor ?? (getColorForMode(mode, "primary") as Color<T>)}
      secondaryColor={secondaryColor ?? (getColorForMode(mode, "secondary") as Color<T>)}
      ariaLabel={ariaLabel}
      className={className}
    />
  );
}
