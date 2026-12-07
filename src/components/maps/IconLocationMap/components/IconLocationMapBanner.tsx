import { Typography } from "@fdir-react/components/data-presentation";

import { defaultLocationIcon } from "../IconLocationMap";

export type IconLabel = {
  title: string;
  svgIcon?: string;
};

type Props = {
  labels: IconLabel[];
};

export const IconLocationMapBanner = ({ labels }: Props) => (
  <div className="icon-location-map-banner">
    {labels.map((label) => (
      <div key={label.title} className="icon-location-map-banner__label">
        <img
          className="icon-location-map-banner__label__icon"
          src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(
            label.svgIcon ? label.svgIcon : defaultLocationIcon,
          )}`}
          alt={`Ikon for ${label.title}`}
        />
        <Typography variant="label" className="icon-location-map-banner__label__title">
          {label.title}
        </Typography>
      </div>
    ))}
  </div>
);
