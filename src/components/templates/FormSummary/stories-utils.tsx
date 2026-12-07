// oxlint-disable react/jsx-key

import { ButtonV1 } from "@fdir-react/components/buttons";
import { Map } from "@fdir-react/components/maps";
import { DeleteSmall, EditSmall, NoticeSmall } from "@fdir-react/icons";
import { action } from "storybook/actions";

import type { FormSummaryPagePropsWithKey } from "./FormSummary";

import { SummaryNotice } from "../Summary";

export const sectionsArray: FormSummaryPagePropsWithKey[] = [
  {
    key: "testReportingLocation",
    sectionTitle: "Locality",
    editable: true,
    editBtnEvent: () => action("Edit button clicked"),
    isCollapsable: false,
    sectionData: [
      {
        contentKey: "notices",
        contentValue: [
          <SummaryNotice
            type="info"
            title="Informasjon"
            headerInfo="10.05.2025"
            icon={NoticeSmall}
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
          />,
          <SummaryNotice
            type="warn"
            title="Advarsel"
            headerInfo="05.10.2025"
            icon={NoticeSmall}
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
          />,
          <SummaryNotice
            type="error"
            title="Feil"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
            icon={NoticeSmall}
            actions={
              <>
                <ButtonV1 label="Redigere" icon={EditSmall} iconLeft={false} />
                <ButtonV1 icon={DeleteSmall} />
              </>
            }
          />,
        ],
        contentTitle: "Notice",
        contentType: "self-contained",
        contentUnit: {},
      },
      {
        contentKey: "locationnumber",
        contentValue: ["test-123456"],
        contentTitle: "Location ID",
        contentType: "text",
        contentUnit: {},
      },
      {
        contentKey: "facilityType",
        contentValue: ["Bryggen A"],
        contentTitle: "Facility",
        contentType: "radio",
        contentUnit: {},
      },
      {
        contentKey: "reportDate",
        contentValue: ["18.11.2021"],
        contentTitle: "Report Date",
        contentType: "datetime",
        contentUnit: {},
      },
      {
        contentKey: "reportWeather",
        contentValue: ["3"],
        contentTitle: "Reported Weather",
        contentType: "selectOne",
        contentUnit: {
          post: " °",
        },
      },
      {
        contentKey: "reportReason",
        contentValue: ["Oppfølgende undersøkelse"],
        contentTitle: "Reason for reporting",
        contentType: "radio",
        contentUnit: {},
      },
      {
        contentKey: "overflowDanger",
        contentValue: [
          "Tekst med langt sammenhengende ord i fare for å overflowe og bli delvis skjult detteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasdetteblirganskelangthvisdetgjentasmye",
        ],
        contentTitle: "Danger of overflow",
        contentType: "radio",
        contentUnit: {},
      },
      {
        contentKey: "contact-details",
        contentTitle: "Contact Details",
        contentType: "row",
      },
      {
        contentKey: "email",
        contentValue: <a href="mailto:test123@fdir.no">test123@fdir.no</a>,
        contentTitle: "Email address",
        contentType: "text",
      },
      {
        contentKey: "phone",
        contentValue: "79269983",
        contentTitle: "Phone Number",
        contentType: "text",
        contentUnit: {},
      },
      {
        contentKey: "test",
        contentType: "map",
        contentValue: (
          <div
            style={{
              position: "relative",
              height: "400px",
              overflow: "hidden",
              margin: "16px",
              borderRadius: "4px",
            }}
          >
            <Map />
          </div>
        ),
      },
      {
        contentKey: "location",
        contentValue: "Bergen",
        contentTitle: "Produksjonsområde",
        contentType: "text",
      },
    ],
  },
  {
    key: "subsection-0",
    sectionTitle: "Substation 1",
    editable: true,
    editBtnEvent: action("Edit Substation Form"),
    isCollapsable: true,
    sectionData: [
      {
        contentKey: "longtitude",
        contentValue: ["60.39988589608567"],
        contentTitle: "Lengdegrad",
        contentType: "text",
        contentUnit: {},
      },
      {
        contentKey: "latitude",
        contentValue: [" 5.307956678133932"],
        contentTitle: "Breddegrad",
        contentType: "text",
        contentUnit: {},
      },
      {
        contentKey: "depthInMeters",
        contentValue: ["21"],
        contentTitle: "Depth in meters",
        contentType: "text",
        contentUnit: {
          post: " m",
        },
      },
      {
        contentKey: "seabedType",
        contentValue: ["Soft"],
        contentTitle: "Seabed Type",
        contentType: "radio",
        contentUnit: {},
      },
      {
        contentKey: "pH",
        contentValue: ["6,7"],
        contentTitle: "pH Balance",
        contentType: "text",
        contentUnit: {
          pre: "pH ",
        },
      },
      {
        contentKey: "hasOtherMeasurements",
        contentValue: ["Nei"],
        contentTitle: "Har annen måling utført?",
        contentType: "selectOne",
        contentUnit: {},
      },
    ],
  },
  {
    key: "subsection-1",
    sectionTitle: "Substation 2",
    editable: true,
    editBtnEvent: action("Edit Substation Form"),
    isCollapsable: true,
    sectionData: [
      {
        contentKey: "longtitude",
        contentValue: ["60.39988589608567"],
        contentTitle: "Lengdegrad",
        contentType: "text",
        contentUnit: {},
      },
      {
        contentKey: "latitude",
        contentValue: [" 5.307956678133932"],
        contentTitle: "Breddegrad",
        contentType: "text",
        contentUnit: {},
      },
      {
        contentKey: "depthInMeters",
        contentValue: ["30"],
        contentTitle: "Depth in meters",
        contentType: "text",
        contentUnit: {
          post: " m",
        },
      },
      {
        contentKey: "seabedType",
        contentValue: ["Hard"],
        contentTitle: "Seabed Type",
        contentType: "radio",
        contentUnit: {},
      },
      {
        contentKey: "pH",
        contentValue: ["7,5"],
        contentTitle: "pH Balance",
        contentType: "text",
        contentUnit: {
          pre: "pH ",
        },
      },
      {
        contentKey: "hasOtherMeasurements",
        contentValue: ["Ja"],
        contentTitle: "Har annen måling utført?",
        contentType: "selectOne",
        contentUnit: {},
      },
      {
        contentKey: "velg-måling",
        contentValue: ["Kobber"],
        contentTitle: "Velg måling",
        contentType: "checkbox",
        contentUnit: {},
      },
    ],
  },
  {
    key: "environmentalReportingReport",
    sectionTitle: "Rapport",
    editable: true,
    editBtnEvent: action("Edit Rapport Form"),
    isCollapsable: false,
    sectionData: [
      {
        contentKey: "reportFile",
        contentValue: <a href="https://www.fiskeridir.no/">report_file_18112021.pdf</a>,
        contentTitle: "Report fle",
        contentType: "fileUpload",
      },
      {
        contentKey: "otherComments",
        contentValue: [
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis et purus in nisl bibendum convallis id faucibus mauris.\n\nNulla non nulla mauris. Integer risus nisl, blandit et risus sed, lobortis sollicitudin mi. Nullam non ultrices nulla. Ut pellentesque purus et sodales molestie. Aenean fringilla commodo eros a volutpat. Proin nec malesuada lacus, at convallis risus. Donec laoreet risus et erat sagittis, eget placerat arcu fringilla. Donec aliquam sodales arcu, in varius magna semper id.",
        ],
        contentTitle: "Andre kommentarer",
        contentType: "textArea",
        contentUnit: {},
      },
    ],
  },
];
