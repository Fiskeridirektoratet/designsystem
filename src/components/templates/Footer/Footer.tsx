import React from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { Typography } from "@fdir-react/components/data-presentation";
import { ChevronRightSmall, ExternalLinkSmall } from "@fdir-react/icons";
import clsx from "clsx";

import { LanguageToggle } from "./LanguageToggle";

interface Label {
  nb: string;
  nn: string;
}

interface Link {
  label: Label;
  href: string;
  external?: boolean;
}

interface Links {
  leftCol?: Link[];
  centerCol?: Link[];
  rightCol?: Link[];
}

export interface FooterProps {
  /** Links to override min side defaults. Object of optional arrays for leftCol, centerCol and rightCol */
  links?: Links;
  /** Values must be "nn" or "nb". Renders a language toggle  */
  language?: string;
  /** Callback for when the language selector is toggled. */
  onLanguageChange?: (lang: string) => void;
  /** Whether to add 10rem spacing to the top of the footer. */
  topPadding?: boolean;
  /** Type decides the style for the footer. 'desktop' is the default which shows things like links and a language toggler. 'internal' shows and empty and shorter footer. */
  type?: "desktop" | "internal";
}

const minsideDefaults: Links = {
  leftCol: [
    {
      label: {
        nb: "Driftsmeldinger",
        nn: "Driftsmeldingar",
      },
      href: "https://www.fiskeridir.no/om-oss/driftsmeldingar",
    },
    {
      label: {
        nb: "Meld fra om tekniske feil",
        nn: "Meld frå om tekniske feil",
      },
      href: "https://dialog.fiskeridir.acossky.no/dialogue/FD-98",
    },
  ],
  centerCol: [],
  rightCol: [
    {
      label: {
        nb: "Kontakt Fiskeridirektoratet",
        nn: "Kontakt Fiskeridirektoratet",
      },
      href: "https://www.fiskeridir.no/Om-oss/kontakt-oss",
    },
    {
      label: {
        nb: "Slik håndterer vi personvern",
        nn: "Slik handterer vi personvern",
      },
      href: "https://www.fiskeridir.no/Om-oss/Personvern",
    },
    {
      label: {
        nb: "Tilgjengelighetserklæring",
        nn: "Tilgjengelegheitserklæring",
      },
      href: "https://uustatus.no/nb/erklaringer/publisert/7fa650a7-8ca5-4d85-9a5c-1a7a9062b40d#",
      external: true,
    },
  ],
};

/**
 * Kommer med standard lenker for Min side som kan overskrives med links prop. I Min side applikasjoner skal midterste kolonne være språkvelger.
 */

const Footer = ({
  links = minsideDefaults,
  language,
  onLanguageChange,
  topPadding = true,
  type = "desktop",
}: FooterProps) => {
  const linksToUse = {
    leftCol: links.leftCol || minsideDefaults.leftCol,
    centerCol: links.centerCol || minsideDefaults.centerCol,
    rightCol: links.rightCol || minsideDefaults.rightCol,
  };

  const toggleLanguage = (event: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
    const newLanguage = (event.target as HTMLInputElement).checked ? "nb" : "nn";
    if (onLanguageChange) {
      onLanguageChange(newLanguage);
    }
  };

  return (
    <footer
      className={clsx("fdir-footer", {
        "fdir-footer--padding": topPadding,
        "fdir-footer--internal": type === "internal",
      })}
    >
      <div className="fdir-footer__content">
        {type === "desktop" && (
          <>
            <div className="fdir-footer__contact-information">
              {linksToUse.leftCol?.map((link) => (
                <Typography
                  variant="description"
                  key={link.href + link.label.nn}
                  className="fdir-footer__contact-wrapper"
                >
                  <IconWrapper
                    source={link.external ? ExternalLinkSmall : ChevronRightSmall}
                    variant="dark"
                    className="fdir-footer__icon"
                  />
                  <a href={link.href}>{language === "nn" ? link.label.nn : link.label.nb}</a>
                </Typography>
              ))}
            </div>

            {linksToUse.centerCol && linksToUse.centerCol.length > 0 && (
              <div className="fdir-footer__contact-information">
                {linksToUse.centerCol?.map((link) => (
                  <Typography
                    variant="description"
                    key={link.href + link.label.nn}
                    className="fdir-footer__contact-wrapper"
                  >
                    <IconWrapper
                      source={link.external ? ExternalLinkSmall : ChevronRightSmall}
                      variant="dark"
                      className="fdir-footer__icon"
                    />
                    <a href={link.href}>{language === "nn" ? link.label.nn : link.label.nb}</a>
                  </Typography>
                ))}
              </div>
            )}

            {language && <LanguageToggle language={language} toggleLanguage={toggleLanguage} />}

            <div className="fdir-footer__contact-information">
              {linksToUse.rightCol?.map((link) => (
                <Typography
                  variant="description"
                  key={link.href + link.label.nn}
                  className="fdir-footer__contact-wrapper"
                >
                  <IconWrapper
                    source={link.external ? ExternalLinkSmall : ChevronRightSmall}
                    variant="dark"
                    className="fdir-footer__icon"
                  />
                  <a
                    href={
                      language === "nn" && link.href.includes("/nb/")
                        ? link.href.replace("/nb/", "/nn/")
                        : link.href
                    }
                  >
                    {language === "nn" ? link.label.nn : link.label.nb}
                  </a>
                </Typography>
              ))}
            </div>
          </>
        )}
      </div>
    </footer>
  );
};

export { Footer };
