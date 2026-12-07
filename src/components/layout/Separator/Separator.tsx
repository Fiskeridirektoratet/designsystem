import {
  Typography,
  type HeadingTagTypes,
} from "@fdir-react/components/data-presentation/Typography";

import { GridItem } from "../Grid";

export interface SeparatorProps {
  title?: string;
  className?: string;
  titleClassName?: string;
  level: HeadingTagTypes;
}

export const Separator = (props: SeparatorProps) => {
  const { title, className = "", titleClassName = "", level } = props;

  const separatorClass = "fdir-separator";

  return (
    <GridItem className={`${separatorClass} ${className}`} colSpan={1} rowSpan={2}>
      {title && (
        <Typography
          marginBefore="small"
          marginAfter="small"
          variant="label"
          tag={level}
          className={`${separatorClass}-title ${titleClassName}`}
        >
          {title}
        </Typography>
      )}
    </GridItem>
  );
};
