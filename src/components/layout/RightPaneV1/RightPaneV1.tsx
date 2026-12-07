import type { ReactElement } from "react";

import type { ButtonGroup, CallToActionButtonV1 } from "@fdir-react/components/buttons";
import type {
  ActivityLog,
  MetaDataV1,
  StatusV1,
  StatusV2,
} from "@fdir-react/components/data-presentation";
import type { Alert } from "@fdir-react/components/feedback";

import type { StatusGroupV1 } from "./StatusGroupV1";

import { Grid, GridItem } from "../Grid";

export type RightPaneV1Props = {
  /** alerts forventer en array av Alerts */
  alerts?: Array<ReactElement<typeof Alert>>;
  /** String verdi */
  title?: string;
  /** 'status' bør være StatusV2. StatusV1 er deprecated */
  status?: ReactElement<typeof StatusV1> | ReactElement<typeof StatusV2>;
  /**
   * @deprecated use metaDataGroup instead
   */
  statusGroup?: ReactElement<typeof StatusGroupV1>;
  /** metaDataGroup må være MetaDataV1 */
  metaDataGroup?: ReactElement<typeof MetaDataV1>;
  /** buttonGroup må være ButtonGroup. */
  buttonGroup?: ReactElement<typeof ButtonGroup>;
  /** callToActionButton må være CallToActionButtonV1 */
  callToActionButton?: ReactElement<typeof CallToActionButtonV1>;
  /** activityLog må være ActivityLog */
  activityLog?: ReactElement<typeof ActivityLog>;
};

/**
 * Figma lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=38799-12400&m=dev
 *
 *
 * Denne komponeneten består av en tittel, en status og metadata etterfulgt av aktuelle valg ifa. buttom group, og av og til en Call-to-Action Button. Den støtter også et par Snackbars, som benyttes til å oppfordre brukeren om vesentlig informasjon knyttet til dataene på den aktuelle siden. Alle elementer benytter predefinerte tekststiler.
 * Det er lagt opp til støtte for opptil 3 rader med meta data. Dette er basert på dagens behov og vi ser at dette burde være tilstrekkelig enn så lenge.
 * I denne komponenten er Button Group bygget for å kunne støtte opptil 10 valg. Negativt valg står for seg selv, men er også mulig å slå av. Vi skal aldri tilby flere enn ett negativt valg.
 *
 *
 * Aktivitetsloggen hører også til denne komponenten men er ikke alltid aktuell å bruke, så også den må det være mulig å slå av.
 */

export const RightPaneV1 = ({
  alerts,
  title,
  status,
  statusGroup,
  metaDataGroup,
  buttonGroup,
  callToActionButton,
  activityLog,
}: RightPaneV1Props) => (
  <Grid>
    {alerts && (
      <GridItem>
        <Grid rowGap="xs">
          {alerts.map((alert, i) => (
            <GridItem key={alert.key ?? `alert-index-${i}`}>{alert}</GridItem>
          ))}
        </Grid>
      </GridItem>
    )}
    {(title || status || metaDataGroup || statusGroup) && (
      <GridItem>
        <Grid rowGap="xs">
          {title && (
            <GridItem>
              <div className="fdir-right-pane__label">{title}</div>
            </GridItem>
          )}
          {status && <GridItem> {status}</GridItem>}
          {statusGroup && <GridItem> {statusGroup}</GridItem>}
          {metaDataGroup && <GridItem> {metaDataGroup}</GridItem>}
        </Grid>
      </GridItem>
    )}
    {buttonGroup && <GridItem>{buttonGroup}</GridItem>}
    {callToActionButton && <GridItem> {callToActionButton}</GridItem>}
    {activityLog && (
      <GridItem>
        <div style={{ marginTop: "1.5rem" }}>{activityLog}</div>
      </GridItem>
    )}
  </Grid>
);
