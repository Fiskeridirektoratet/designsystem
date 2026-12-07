import { useEffect, useState } from "react";

import type { CoordinateBase } from "../../types";

import { Typography } from "../../../data-presentation/Typography";

const wgs84SRID = "4326";

type Props = {
  coordinate: CoordinateBase;
};

export const MunicipalityLabel = ({ coordinate }: Props) => {
  const [municipality, setMunicipality] = useState<string | undefined>();

  useEffect(() => {
    if (!coordinate?.lat || !coordinate?.lng) {
      setMunicipality(undefined);
      return undefined;
    }

    const controller = new AbortController();

    const apiUrl = `https://ws.geonorge.no/kommuneinfo/v1/punkt?nord=${coordinate.lat}&ost=${coordinate.lng}&koordsys=${wgs84SRID}`;
    fetch(apiUrl, { signal: controller.signal })
      .then((r) =>
        r.ok
          ? r.json().then((json) => setMunicipality(json.kommunenavn))
          : setMunicipality(undefined),
      )
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        throw err;
      });

    return () => controller.abort();
  }, [coordinate?.lat, coordinate?.lng]);

  return municipality ? (
    <div className="municipalityLabel">
      <Typography tag="p" variant="body">
        Kommune
      </Typography>
      <Typography variant="body" style="bold">
        {municipality}
      </Typography>
    </div>
  ) : null;
};
