import type { ReactElement } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { Typography } from "@fdir-react/components/data-presentation";
import { Edit } from "@fdir-react/icons";

/*
  "Editer" knapp med blyant ikon.
  Originalt laga ift. FDIRNO-1465: Circumstances
  Basert Figma design for Min side: https://www.figma.com/file/K5vYuORfPgNWIh8gooF0YI/Min-Side%3A-Master?node-id=4476%3A8697
*/

interface BtnProps {
  onClick: () => void;
  label?: string;
}

/**
 * @deprecated - Use ButtonV1 with pencil icon instead.
 */
export const PencilEditButton = (props: BtnProps): ReactElement => {
  const { label = "Endre", onClick } = props;

  const rootClass = "fdir-pencil-edit-button";
  const labelClass = `${rootClass} text-label`;

  return (
    <button
      className={rootClass}
      tabIndex={0}
      onClick={() => onClick()}
      onKeyDown={(event) => {
        if (["enter", "space"].includes(event.key.toLowerCase())) {
          onClick();
        }
      }}
    >
      <IconWrapper source={Edit} />
      <Typography variant="label" className={labelClass}>
        {label}
      </Typography>
    </button>
  );
};
