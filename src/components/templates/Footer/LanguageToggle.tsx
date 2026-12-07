import React from "react";

interface LanguageToggleProps {
  language: string;
  toggleLanguage: (event: React.MouseEvent<HTMLInputElement, MouseEvent>) => void;
}
export const LanguageToggle = ({ language, toggleLanguage }: LanguageToggleProps) => (
  <div className="fdir-footer__language-toggle">
    <label htmlFor="language-switcher" className="switch">
      <input
        id="language-switcher"
        type="checkbox"
        defaultChecked={language === "nb"}
        role="switch"
        onClick={(event) => toggleLanguage(event)}
      />
      <span className="slider">
        <div className="active-slider" />
      </span>
      <span className="language-toggle-sr">
        {language === "nb" ? "Velg målform " : "Vel målform "}
      </span>
      <span aria-live="off" aria-atomic="true" className="language-toggle-sr">
        {language === "nb" ? "Bokmål er valgt" : "Nynorsk er valt"}
      </span>
      <span
        className={language === "nb" ? "lang lang-bokmal " : "lang lang-bokmal underline"}
        aria-hidden="true"
      >
        Bokmål
      </span>
      <span
        className={language === "nn" ? "lang lang-nynorsk " : "lang lang-nynorsk underline"}
        aria-hidden="true"
      >
        Nynorsk
      </span>
    </label>
  </div>
);
