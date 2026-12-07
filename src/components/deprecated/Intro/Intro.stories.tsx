import type { IntroBaseProps } from "./Intro.tsx";

import { Intro } from "./Intro.tsx";

export default {
  title: "Deprecated/Intro",
  component: Intro,
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=22360-8664&mode=dev",
    },
  },
  tags: ["deprecated"],
};

export const IntroExample = {
  render: (args: IntroBaseProps) => <Intro {...args} />,

  args: {
    category: "Kategori",
    headerTxt: "Side-header i H1 - obligatorisk",
    ingress: "Dette er en ingress - som er valgfri å bruke",
    introtext:
      "Introduksjon eller forklarende tekst til følgende skjema skrives her. Ennå usikker på om dette er noe vi burde kreve eller om det blir for strengt",
    instructiontext: "Ekstra påminnelse om å fylle ut obligatoriske felt - valgfritt",
  },
};
