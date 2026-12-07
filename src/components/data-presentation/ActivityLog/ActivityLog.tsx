import React, { useState } from "react";
import type { MouseEventHandler } from "react";

import { BadgeSmall, IconWrapper } from "@fdir-react/components/assets";
import { ChevronDownSmall, ChevronUpSmall } from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";
import { Typography } from "@fdir-react/components/data-presentation";
import { Pagination } from "@fdir-react/components/navigation";
import useMediaQueries from "@fdir-react/hooks/useMediaQueries";

export type Activity = {
  id: number;
  date: Date;
  what: string;
  who: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  newActivity?: boolean;
};

export type ActivityLogProps = {
  activities: Activity[];
};

const rootClass = "fdir-activity-log";

type HeaderButtonMobileProps = {
  isExpanded: boolean;
  setIsExpanded: React.Dispatch<React.SetStateAction<boolean>>;
  setDisplayMore: React.Dispatch<React.SetStateAction<boolean>>;
  activityLength: number;
  setItemsToShow: React.Dispatch<React.SetStateAction<number>>;
};

const formatDate = (date: Date): string => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice(2);
  return `${day}.${month}.${year}`;
};

const HeaderButtonMobile = ({
  isExpanded,
  setIsExpanded,
  activityLength,
  setItemsToShow,
  setDisplayMore,
}: HeaderButtonMobileProps) => {
  const toggleActivitiesVisibility = () => {
    setIsExpanded(!isExpanded);
    setItemsToShow(5);
    setDisplayMore(activityLength > 5);
  };

  return (
    <button
      className={`${rootClass}__header--button ${
        !isExpanded ? `${rootClass}__header--collapsed` : ""
      }`}
      onClick={toggleActivitiesVisibility}
      aria-label="Vis/skjul aktivitetslogg"
    >
      <span className={`${rootClass}__header--title`}>AKTIVITETSLOGG</span>

      {!isExpanded && (
        <div className={`${rootClass}__header--activity`} aria-label="Antall Aktiviteter">
          {activityLength > 0 ? <span>{activityLength}</span> : <span>0</span>}
        </div>
      )}
      <IconWrapper
        className={`${rootClass}__chevron-element`}
        source={!isExpanded ? ChevronDownSmall : ChevronUpSmall}
      />
    </button>
  );
};

const HeaderDivDesktop: React.FC = () => (
  <div className={`${rootClass}__header`} aria-label="Aktivitetsloggoverskrift" role="region">
    <Typography className={`${rootClass}__header--title`}>AKTIVITETSLOGG</Typography>
  </div>
);

interface ActivityItemProps {
  activity: Activity;
  isActive: boolean;
  activityLength: number;
  onClick: () => void;
}

const ActivityItem: React.FC<ActivityItemProps> = ({
  activity,
  onClick,
  isActive,
  activityLength,
}): React.ReactElement => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isActive || activityLength === 1) {
      activity.onClick?.(e);
      onClick();
    }
  };

  return activity.onClick ? (
    <li className={`${rootClass}__interactive__item`}>
      <p className={`${rootClass}__interactive__item--date`}>{formatDate(activity.date)}</p>
      <button
        className={`${rootClass}__interactive__item--button ${
          isActive ? `${rootClass}__interactive__item--button--active` : ""
        }`}
        onClick={handleClick}
      >
        {activity.newActivity && (
          <span className={`${rootClass}__interactive__item--button--activity--new`}>
            <BadgeSmall />
          </span>
        )}
        <span className={`${rootClass}__interactive__item--button--activity`}>{activity.what}</span>
        <span className={`${rootClass}__interactive__item--button--responsible`}>
          {activity.who}
        </span>
      </button>
    </li>
  ) : (
    <li className={`${rootClass}__item`}>
      <p className={`${rootClass}__item--date`}>{formatDate(activity.date)}</p>
      {activity.newActivity && (
        <span className={`${rootClass}__item--activity--new`}>
          <BadgeSmall />
        </span>
      )}
      <p className={`${rootClass}__item--activity`}>{activity.what}</p>
      <p className={`${rootClass}__item--responsible`}>{activity.who}</p>
    </li>
  );
};

/**
 * <h2>Retningslinjer for Activitylog</h2>
 * Komponenten presenterer logging og historikk (og muligens versjonering?) for ulike elementer.
 *
 * Vi viser 12 aktiviteter før listen brytes opp i flere sider og paginering presenteres - se til eksempelet.
 * Pagineringen lar brukeren bla innenfor rammen av aktivitetsloggen. Listen kan bestå av en kombinasjon av både klikkbare og ikke-klikkbare elementer.
 * På mobil vises aktivitetsloggen kollapset som utgangspunkt, med indikator for hvor mange nye aktiviteter elementet inneholder.
 * Komponenten kan så ekspanderes til å først vise kun disse nye aktivitetene og har videre et valg for å utvide ytterligere for å vise all aktivitet.
 * Det kan også her være aktuelt med paginering, men da først etter at en har ekspandert andre gang, og om det skulle være flere enn 12 aktiviteter.
 *
 * Tekster for de enkelte aktivitetene skal formuleres med subjekt/objekt etterfulgt av verb, uten å bruke ordet “er” før verbet.
 */

export const ActivityLog: React.FC<ActivityLogProps> = ({ activities }: ActivityLogProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(5);
  const [displayMore, setDisplayMore] = useState(true);
  const [activeActivityIndex, setActiveActivityIndex] = useState(0);
  const { isSmallMobile } = useMediaQueries();

  const pageSize = 12;

  const sortedActivities = [...(activities ?? [])].sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  );

  const displayedActivities =
    isSmallMobile && isExpanded && displayMore
      ? sortedActivities.slice(0, itemsToShow)
      : sortedActivities.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleLoadMore = () => {
    setItemsToShow(pageSize);
    setDisplayMore(false);
  };

  const handleActivityClick = (index: number) => {
    setActiveActivityIndex(index === activeActivityIndex ? -1 : index);
  };

  return (
    <div
      className={`${!isExpanded && isSmallMobile ? `${rootClass}--collapsed` : `${rootClass}`}`}
      aria-label="Aktivitetslogg"
      role="region"
    >
      {isSmallMobile ? (
        <HeaderButtonMobile
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
          activityLength={activities.length}
          setItemsToShow={setItemsToShow}
          setDisplayMore={setDisplayMore}
        />
      ) : (
        <HeaderDivDesktop />
      )}
      {(!isSmallMobile || isExpanded) && (
        <>
          <ul className={`${rootClass}__list`}>
            {displayedActivities.length > 0 ? (
              displayedActivities.map((activity, index) => (
                <ActivityItem
                  key={`${index}-${activity.date.valueOf()}`}
                  activity={activity}
                  isActive={index === activeActivityIndex}
                  onClick={() => handleActivityClick(index)}
                  activityLength={activities.length}
                />
              ))
            ) : (
              <li className={`${rootClass}__item--empty`}>
                <span>Det er ingen elementer å vise</span>
              </li>
            )}
          </ul>
          {isSmallMobile && displayedActivities.length > 0 && displayMore ? (
            <div className={`${rootClass}__show-more`}>
              <ButtonV1
                label="Se eldre aktiviteter"
                icon={ChevronDownSmall}
                onClick={handleLoadMore}
                iconLeft={false}
                className={`${rootClass}__show-more--button`}
                id="show-more-button"
              />
            </div>
          ) : (
            activities.length > pageSize &&
            displayedActivities && (
              <div
                className={`${rootClass}__pagination-wrapper`}
                aria-label="Sidevelger"
                role="navigation"
              >
                <Pagination
                  pageSize={pageSize}
                  mobilePageSize={pageSize}
                  onPageChange={setCurrentPage}
                  totalItems={activities.length}
                  pageNr={currentPage}
                />
              </div>
            )
          )}
        </>
      )}
    </div>
  );
};
