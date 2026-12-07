import type { SectionProps } from "../..";

import { BlockHeader, registerSection } from "../..";

const LocationBlockHeader = ({ section }: SectionProps): React.JSX.Element => {
  const index = ((section.input?.props?.listIndex as number | undefined) ?? 0) + 1;

  return <BlockHeader>{`Lokasjon ${index}`}</BlockHeader>;
};

export const register = (): void => {
  registerSection("storage-block-header", LocationBlockHeader, { noBoxTitle: true, noBox: true });
};
