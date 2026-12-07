import type { ReactElement } from "react";
import { useState } from "react";

import { Grid, GridItem } from "@fdir-react/components/layout";
import { action } from "storybook/actions";
import { expect, userEvent, within, screen } from "storybook/test";

import { filesArray, filesInProgressArray } from "../dummyProps";
import { type FileReference } from "../FormFileUpload";
import { FormFilesList } from "./FormFileList";

export default {
  title: "Inputs/FileUpload/FormFileList",
  component: FormFilesList,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id=9326%3A5520",
    },
    controls: {
      include: ["deleteWithoutConfirmation", "customText"],
    },
  },
};

const getFileDownloadUrl = () =>
  "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";
const updateState = (key: string, value: FileReference[]) => {
  action(key)(value);
};

export const Default = {
  render: ({
    deleteWithoutConfirmation,
  }: {
    deleteWithoutConfirmation?: boolean;
  }): ReactElement => {
    const [filesData, setFilesData] = useState<FileReference[] | undefined>(filesArray);

    const deleteFile = (f: FileReference, _allFiles: FileReference[]): FileReference[] => {
      setFilesData((oldFiles) => oldFiles?.filter((of) => f.originalname !== of.originalname));
      return filesData ?? [];
    };

    return (
      <Grid>
        <GridItem colSpan={12}>
          <p>[File upload would go here]</p>
        </GridItem>
        <GridItem colSpan={12}>
          <FormFilesList
            name="files-list"
            getFileDownloadUrl={getFileDownloadUrl}
            deleteFile={deleteFile}
            deleteWithoutConfirmation={deleteWithoutConfirmation}
            filesData={filesData}
            progress={filesInProgressArray}
            updateState={updateState}
            deleteProgress={() => {}}
          />
        </GridItem>
      </Grid>
    );
  },

  args: {
    deletable: true,
    deleteWithoutConfirmation: false,
  },
};

export const Tests = {
  render: ({
    deleteWithoutConfirmation,
  }: {
    deleteWithoutConfirmation?: boolean;
  }): ReactElement => {
    const [filesData, setFilesData] = useState<FileReference[] | undefined>(filesArray);

    const deleteFile = (f: FileReference, _allFiles: FileReference[]): FileReference[] => {
      setFilesData((oldFiles) => oldFiles?.filter((of) => f.originalname !== of.originalname));
      return filesData ?? [];
    };

    return (
      <Grid>
        <GridItem colSpan={12}>
          <p>[File upload would go here]</p>
        </GridItem>
        <GridItem colSpan={12}>
          <FormFilesList
            name="files-list"
            getFileDownloadUrl={getFileDownloadUrl}
            deleteFile={deleteFile}
            deleteWithoutConfirmation={deleteWithoutConfirmation}
            filesData={filesData}
            progress={filesInProgressArray}
            updateState={updateState}
            deleteProgress={() => {}}
          />
        </GridItem>
      </Grid>
    );
  },

  args: {
    deletable: true,
    deleteWithoutConfirmation: false,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const fileItem = {
      name: "boringFile1.pdf",
      size: "1.21 KB",
      status: "Ferdig opplastet",
    };

    const input = canvas.getByText(fileItem.name);
    await expect(input).toBeVisible();

    const size = input.parentElement?.parentElement?.getElementsByClassName(
      "fdir-file-list-item-progress-size",
    )[0];
    await expect(size?.textContent).toBe(fileItem.size);

    const status = input.parentElement?.parentElement?.getElementsByClassName(
      "fdir-file-list-item-progress-done-msg",
    )[0];
    await expect(status?.textContent).toBe(fileItem.status);

    const deleteButton = input.parentElement?.getElementsByTagName("button")[0];
    await expect(deleteButton).toBeVisible();

    // check modal
    if (deleteButton) {
      await userEvent.click(deleteButton);
    }
    const modal = screen.getByRole("dialog");
    const modalHeader = modal.getElementsByTagName("h2")[0];
    const modalText = modal.getElementsByTagName("p")[0];

    await expect(modalHeader).toBeVisible();
    await expect(modalHeader.textContent).toBe("Slette fil?");
    await expect(modalText).toBeVisible();
    await expect(modalText.textContent).toBe(`Vil du slette filen ${fileItem.name}?`);

    // cancel deleting
    const cancelButton: HTMLInputElement = await screen.findByRole("button", {
      name: "Nei, avbryt",
    });
    await userEvent.click(cancelButton);

    await expect(input).toBeVisible();

    // confirm deleting
    if (deleteButton) {
      await userEvent.click(deleteButton);
    }
    const confirmButton: HTMLInputElement = await screen.findByRole("button", {
      name: "Ja, slett filen",
    });
    await userEvent.click(confirmButton);

    await expect(modalHeader).not.toBeVisible();
    await expect(input).not.toBeVisible();
  },
};
