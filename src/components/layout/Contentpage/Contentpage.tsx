import type { ReactNode } from "react";
import React, {
  useEffect,
  useLayoutEffect,
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";

import type { TabOptions } from "@fdir-react/components/navigation";

import { IconWrapper } from "@fdir-react/components/assets";
import { Typography } from "@fdir-react/components/data-presentation/Typography";
import { TabView } from "@fdir-react/components/navigation";
import { selectItem } from "@fdir-react/helpers/keyboardNavigation";
import { useClickOutside, useMediaQueries } from "@fdir-react/hooks";
import { ClosePanel, OpenPanel } from "@fdir-react/icons";
import clsx from "clsx";

export interface Content {
  /** HTML/ReactNode Innhold for panel "a" i innholdssiden. */
  a?: ReactNode;
  /** HTML/ReactNode Innhold for panel "b" i innholdssiden. */
  b?: ReactNode;
  /** HTML/ReactNode Innhold for en fullbredde rad over "a" og "b" på innholdssiden. */
  contentHeader?: ReactNode;
}

export interface TabContent extends Content {
  /** Nøkkel/identifiktator for arkfane. */
  key: number;
}

export interface BaseContentpageProps {
  /** Her vil ein typisk oppgi domene eller tjenestenamn. Vises over tittel, i mindre font. */
  category?: string | ReactNode;
  /** H1 tittel for innholdssiden. */
  title: string;
  /** Ein paragraf med tekstleg innhold. */
  description?: string | ReactNode;
  /** Reverser størrelsene på innholds-panelene.
   * @default false -  Ved mobile view, så vil stort panel vises over lite panel. Motsatt for reverseContent=true.
   */
  reversePanelSize?: boolean;
  /**
   * Reverser bakgrunnsfarge på innholds-panelene.
   * @default false - Panel A har kvit bakgrunn, og panel B har grå bakgrunn.
   */
  reversePanelBackground?: boolean;
  /** Callback når man bytter tab i innholdssiden */
  onTabSelected?: (tabKey: number) => void;
  /**
   * Mobilpadding for panel A?
   * @default true
   */
  mobilePaddingA?: boolean;
  /**
   * Mobilpadding for panel B?
   * @default true
   */
  mobilePaddingB?: boolean;
  /** Mulighet for å gjemme b-element, oppfylles (når b er undefined) OG (hideBside er true) */
  hideBside?: boolean;
}

export interface ContentpageProps extends BaseContentpageProps {
  /** Innhold for siden uten tabs. For Må oppgi innhold for både Stort og Lite panel. Består av HTMLElementer/ReactNodes. */
  content: Content;
  /** Når innhold (content) ikkje består av ei liste, kan du ikkje bruke tabs. For å bruke tabs må du definere en liste med innhold. som også inkluderer tab-key. */
  tabs?: never;
  /** Når innhold (content) ikkje består av ei liste, kan du ikkje bruke tabs. For å bruke tabs må du definere en liste med innhold. som også inkluderer tab-key. */
  initialTab?: never;
  /** Bruker Anchor tags (<a>) i stedet for <button> i Arkfane knappene */
  useAnchorTabs?: never;
}

export interface ContentpageWithTabsProps extends BaseContentpageProps {
  /** Liste av innhold for siden per tab. For Må oppgi innhold for både Stort og Lite panel, samt tab-key. Består av HTMLElementer/ReactNodes. */
  content: TabContent[];
  /** Liste over tabs. Består av tittel, nøkkel, og muligens ikon. */
  tabs: TabOptions[];
  /** Hvilken arkfane som skal være aktiv ved første render. Faller tilbake til 0 dersom ikke oppgitt. Her må utviklere være obs på egne tab nøkler. */
  initialTab?: number;
  /** Bruker Anchor tags (<a>) i stedet for <button> i Arkfane knappene */
  useAnchorTabs?: boolean;
}

export interface ContentpageRef {
  closeTabletPanel: () => void;
}

/**
 * Komponent som fungerer som ein layout/template, for å forsikre konsistent utforming av innholdssider.
 * Består av ein header, og to paneler for innhold, og eventuelt arkfaner med forskjellig innhold i panelene.
 * I tabletvisning kan panel lukkes ved klikk utenfor, escape eller ved å legge på en ref og kalle <code>contentPageRef.current?.closeTabletPanel()</code>.
 * @param {ContentpageProps | ContentpageWithTabsProps} props - Props for komponenten. To interface varianter skiller mellom innholdsider som skal ha tabs eller ikke.
 */
export const Contentpage = forwardRef<ContentpageRef, ContentpageWithTabsProps | ContentpageProps>(
  (props, ref) => {
    const {
      category,
      title,
      description,
      content,
      reversePanelSize,
      reversePanelBackground,
      hideBside,
      onTabSelected,
      mobilePaddingA = true,
      mobilePaddingB = true,
      initialTab,
      useAnchorTabs,
      tabs,
    } = props;

    const usesTabs = props.tabs !== undefined;
    const [activeTab, setActiveTab] = React.useState<number>(initialTab || 0);
    const { isTablet, isSmallMobile } = useMediaQueries();
    const [tabletExpandB, setTabletExpandB] = useState(false);
    const [isStickyA, setisStickyA] = useState(false);
    const [isStickyB, setisStickyB] = useState(false);
    const [tabletExpandA, setTabletExpandA] = useState(false);
    const collapsableRefB = useRef(null);
    const collapsableRefA = useRef(null);
    useClickOutside(collapsableRefB, () => setTabletExpandB(false));
    useClickOutside(collapsableRefA, () => setTabletExpandA(false));

    // Toggle position attribute for collapsable tablet panel
    const handleScroll = () => {
      const stickyPoint = 200;
      if (reversePanelSize) {
        setisStickyA(window.scrollY >= stickyPoint);
      } else {
        setisStickyB(window.scrollY >= stickyPoint);
      }
    };

    useLayoutEffect(() => {
      const calculateStickyPoint = () => {
        let stickyPoint = 0;
        if (!isSmallMobile && isTablet) {
          const element = document.querySelector(".fdir-contentpage-layout_header");
          if (element) {
            stickyPoint = element.getBoundingClientRect().bottom + window.scrollY;
          }
        }
        return stickyPoint;
      };

      const initialStickyPoint = calculateStickyPoint();

      window.addEventListener("resize", calculateStickyPoint);
      if (reversePanelSize) {
        setisStickyA(window.scrollY >= initialStickyPoint);
      } else {
        setisStickyB(window.scrollY >= initialStickyPoint);
      }

      window.addEventListener("scroll", () => {
        if (reversePanelSize) {
          setisStickyA(window.scrollY >= initialStickyPoint);
        } else {
          setisStickyB(window.scrollY >= initialStickyPoint);
        }
      });

      return () => {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", calculateStickyPoint);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSmallMobile, reversePanelSize, content, isTablet]);

    const closeIfEscapePressed = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (tabletExpandB) {
          setTabletExpandB(false);
        }
        if (tabletExpandA) {
          setTabletExpandA(false);
        }
      }
    };

    const closeTabletPanel = () => {
      setTabletExpandA(false);
      setTabletExpandB(false);
    };

    useImperativeHandle(ref, () => ({
      closeTabletPanel,
    }));

    useEffect(() => {
      document.addEventListener("keydown", closeIfEscapePressed);
      return () => {
        document.removeEventListener("keydown", closeIfEscapePressed);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tabletExpandB, tabletExpandA]);

    useEffect(() => {
      const initialTabMissmatch = usesTabs && initialTab !== undefined && initialTab !== activeTab;

      if (initialTabMissmatch) {
        setActiveTab(initialTab);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialTab]);

    const handleSetActiveTab = (tabKey: number) => {
      setActiveTab(tabKey);

      if (onTabSelected) {
        onTabSelected(tabKey);
      }
    };

    const rootClass = "fdir-contentpage-layout";

    const buildTabSwitcher = () => (
      <div className={clsx(`${rootClass}_header_tabswitcher`)}>
        {Boolean(tabs) && (
          <TabView
            activeTab={activeTab}
            setActiveTab={handleSetActiveTab}
            tabs={tabs as TabOptions[]}
            useAnchorTabs={useAnchorTabs}
          />
        )}
      </div>
    );

    const buildHeader = () => (
      <div
        className={clsx(`${rootClass}_header`, usesTabs ? `${rootClass}_header--with-tabs` : ``)}
      >
        {category &&
          (typeof category === "string" ? (
            <Typography variant="category" tag="span">
              {category}
            </Typography>
          ) : (
            category
          ))}
        <Typography variant="h1" tag="h1">
          {title}
        </Typography>
        {description &&
          (typeof description === "string" ? (
            <Typography tag="p">{description}</Typography>
          ) : (
            description
          ))}
        {usesTabs ? buildTabSwitcher() : null}
      </div>
    );

    const buildContent = () => {
      let nodes: Content | TabContent = !usesTabs
        ? (content as Content)
        : ((content as TabContent[]).find((tab) => tab.key === activeTab) as TabContent);

      if (!nodes) {
        nodes = {};
      }

      const aSlot = () => {
        const cls = clsx(
          `${rootClass}_content_a`,
          reversePanelSize ? `${rootClass}_content_a--reverse-size` : "",
          reversePanelBackground ? `${rootClass}_content_a--reverse-background` : "",
          mobilePaddingA ? `${rootClass}_content_a--mobile-padding` : "",
          tabletExpandA && reversePanelSize ? `${rootClass}_content_a--expanded` : "",
          isStickyA && reversePanelSize ? `${rootClass}_content_a--sticky` : "",
        );

        const clsNoSticky = clsx(
          `${rootClass}_content_a`,
          reversePanelSize ? `${rootClass}_content_a--reverse-size` : "",
          reversePanelBackground ? `${rootClass}_content_a--reverse-background` : "",
          mobilePaddingA ? `${rootClass}_content_a--mobile-padding` : "",
          tabletExpandA && !reversePanelSize ? `${rootClass}_content_a--expanded` : "",
        );

        return (
          <>
            {!isSmallMobile && (
              <div
                className={cls}
                ref={collapsableRefA}
                onClick={() => {
                  if (!tabletExpandA && reversePanelSize && isTablet && !isSmallMobile) {
                    setTabletExpandA(true);
                  }
                }}
              >
                {reversePanelSize && isTablet && !isSmallMobile && (
                  <>
                    <div
                      className={`${rootClass}_content_a--tablet`}
                      role="button"
                      onClick={() => setTabletExpandA(!tabletExpandA)}
                      onKeyDown={(e) => {
                        selectItem(e, () => setTabletExpandA(!tabletExpandA));
                      }}
                      tabIndex={0}
                    >
                      <Typography tag="span" variant="category">
                        FILTER
                      </Typography>
                      <IconWrapper source={tabletExpandA ? OpenPanel : ClosePanel} />
                    </div>
                    {isTablet && (
                      <div className="blur-panel-a" onClick={() => setTabletExpandA(true)} />
                    )}
                  </>
                )}
                <div
                  className={
                    !tabletExpandA && reversePanelSize
                      ? `${rootClass}_content_a--tablet-collapsed`
                      : ""
                  }
                >
                  {!isSmallMobile && isTablet && nodes.a}
                </div>
                {!isSmallMobile && !isTablet && nodes.a}
              </div>
            )}
            {isSmallMobile && <div className={clsNoSticky}>{nodes.a}</div>}
          </>
        );
      };

      const bSlot = () => {
        const cls = clsx(
          `${rootClass}_content_b`,
          reversePanelSize ? `${rootClass}_content_b--reverse-size` : "",
          reversePanelBackground ? `${rootClass}_content_b--reverse-background` : "",
          mobilePaddingB ? `${rootClass}_content_b--mobile-padding` : "",
          tabletExpandB && !reversePanelSize ? `${rootClass}_content_b--expanded` : "",
          isStickyB && !reversePanelSize ? `${rootClass}_content_b--sticky` : "",
        );

        const clsNoSticky = clsx(
          `${rootClass}_content_b`,
          reversePanelSize ? `${rootClass}_content_b--reverse-size` : "",
          reversePanelBackground ? `${rootClass}_content_b--reverse-background` : "",
          mobilePaddingB ? `${rootClass}_content_b--mobile-padding` : "",
          tabletExpandB && !reversePanelSize ? `${rootClass}_content_b--expanded` : "",
        );

        if (nodes.b !== undefined) {
          return (
            <>
              {!isSmallMobile && (
                <div
                  className={cls}
                  ref={collapsableRefB}
                  onClick={() => {
                    if (!tabletExpandB && isTablet && !isSmallMobile) {
                      setTabletExpandB(true);
                    }
                  }}
                >
                  {!reversePanelSize && isTablet && !isSmallMobile && (
                    <>
                      <div
                        className={`${rootClass}_content_b--tablet`}
                        role="button"
                        onClick={() => setTabletExpandB(!tabletExpandB)}
                        onKeyDown={(e) => {
                          selectItem(e, () => setTabletExpandB(!tabletExpandB));
                        }}
                        tabIndex={0}
                      >
                        <Typography tag="span" variant="category">
                          STATUS
                        </Typography>
                        <IconWrapper source={tabletExpandB ? ClosePanel : OpenPanel} />
                      </div>
                      {isTablet && (
                        <div className="blur-panel-b" onClick={() => setTabletExpandB(true)} />
                      )}
                    </>
                  )}
                  <div className={!tabletExpandB ? `${rootClass}_content_b--tablet-collapsed` : ""}>
                    {!isSmallMobile && isTablet && nodes.b}
                  </div>
                  {!isSmallMobile && !isTablet && nodes.b}
                </div>
              )}
              {isSmallMobile && <div className={clsNoSticky}>{nodes.b}</div>}
            </>
          );
        }

        return <>{!isTablet && <div className={cls} />}</>;
      };

      return (
        <>
          {nodes.contentHeader}
          <div
            className={clsx(
              `${rootClass}_content`,
              reversePanelSize ? `${rootClass}_content--reverse-size` : ``,
            )}
          >
            {aSlot()}
            {hideBside && nodes.b === undefined ? "" : bSlot()}
          </div>
        </>
      );
    };

    return (
      <div className={clsx(rootClass)}>
        {buildHeader()}
        <div className={clsx(`${rootClass}_header_seperator`)}>
          <div />
        </div>
        {buildContent()}
      </div>
    );
  },
);
