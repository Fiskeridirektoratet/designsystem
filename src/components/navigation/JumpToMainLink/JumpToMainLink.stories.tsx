import type { JumpToMainLinkProps } from "@fdir-react/components/navigation/JumpToMainLink/JumpToMainLink";
import type { Meta } from "@storybook/react-vite";

import { JumpToMainLink } from "@fdir-react/components/navigation/JumpToMainLink/JumpToMainLink";

const meta = {
  title: "Navigation/JumpToMainLink",
  component: JumpToMainLink,
  decorators: (Story) => (
    <div>
      <p>
        Bruk tab-knappen for å sette fokus på &quot;Hopp til hovedinnhold&quot;-linken, den er kun
        synlig når i fokus.
      </p>
      <Story />
    </div>
  ),
  parameters: {
    a11y: {
      disable: false,
    },
  },
} satisfies Meta<JumpToMainLinkProps>;

export default meta;

/**
 * JumpToMainLink-komponenten vises kun under fokus og skiller på bokmål og nynorsk.
 * Her er på bokmål.
 */
export const Default = () => <JumpToMainLink mainContentId="main-content" language="nb" />;
