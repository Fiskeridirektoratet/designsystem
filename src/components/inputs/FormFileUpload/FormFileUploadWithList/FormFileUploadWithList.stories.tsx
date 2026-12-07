import { useState } from "react";
import { IntlProvider } from "react-intl";

import type { FileReference } from "@fdir-react/components/inputs";
import type { StoryFn, StoryObj } from "@storybook/react-vite";

import { expect, fireEvent, within, waitFor, fn, screen } from "storybook/test";

import type { FormFileUploadWithListProps } from "./FormFileUploadWithList";

import { getFileDownloadUrl, updateState } from "../dummyProps";
import { FormFileUploadWithList } from "./FormFileUploadWithList";

export default {
  title: "Inputs/FileUpload/FormFileUploadWithList",
  component: FormFileUploadWithList,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id=9326%3A5520",
    },
    docs: {
      story: {
        height: "16rem",
      },
    },
    controls: {
      include: [
        "label",
        "multiple",
        "disabled",
        "deleteWithoutConfirmation",
        "maxFileSize",
        "maxNameLength",
        "fileSpecifiers",
        "uploadLabel",
        "validationErrorMessage",
      ],
    },
  },
};

const FileUploadWithProgressSimulation: StoryFn<typeof FormFileUploadWithList> = (
  args: FormFileUploadWithListProps,
) => {
  const [uploaded, setUploaded] = useState<FileReference[]>([]);
  const deleteFile = (f: FileReference) => {
    setUploaded((oldFiles) => oldFiles.filter((of) => f.versionId !== of.versionId));
    return uploaded;
  };

  const onUploadSuccess = (file: FileReference) => {
    setUploaded((pv) => [...pv, file]);
  };

  const customUpload = (
    formData: FormData,
    onDataProgress: (progressEvent: ProgressEvent) => void,
  ) =>
    new Promise((resolve) => {
      const file = formData.get("file") as File;
      let loadedPercent = 0;
      const total = file.size;
      const timeout = setInterval(() => {
        loadedPercent += 2;
        if (loadedPercent <= 100) {
          onDataProgress(
            new ProgressEvent("testType", {
              loaded: (loadedPercent / 100) * total,
              total,
            }),
          );
          return;
        }
        resolve({
          data: [
            {
              originalname: file.name,
              versionId: `${Math.random()}`,
            },
          ],
        });
        clearInterval(timeout);
      }, 30);
    });

  return (
    <div style={{ maxWidth: "25rem" }}>
      <IntlProvider locale="nb">
        <FormFileUploadWithList
          {...args}
          filesData={uploaded}
          deleteFile={deleteFile}
          customUpload={customUpload}
          onUploadSuccess={onUploadSuccess}
        />
      </IntlProvider>
    </div>
  );
};

export const Default: StoryObj<typeof FormFileUploadWithList> = {
  render: FileUploadWithProgressSimulation,
  args: {
    id: "files-upload-with-list-demo",
    name: "files-upload-with-list",
    label: "Filopplasting for viktige filer",
    fileUploadPath: "/path/does-not/exist",
    multiple: true,
    clearOnUploadSuccess: true,
    updateState,
    onProgressUpdate: fn(),
    getFileDownloadUrl,
    deleteWithoutConfirmation: false,
    disabled: false,
    maxFileSize: 100 * 1024 * 1024,
    maxNameLength: 100,
    fileSpecifiers: ".jpg, application/pdf, png",
  },
};

export const Tests: StoryObj<typeof FormFileUploadWithList> = {
  render: FileUploadWithProgressSimulation,

  args: {
    ...Default.args,
    maxNameLength: 15,
    maxFileSize: 30 * 1024 * 1024,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const input = canvas.getByLabelText("Filopplasting for viktige filer", { selector: "input" });

    const getFile = (name: string, type: string) =>
      new File([""], name, { type, lastModified: new Date().valueOf() });

    const uploadFile = (name: string, type: string) => {
      const file = getFile(name, type);
      void fireEvent.change(input, {
        target: { files: { item: () => file, length: 1, 0: file } },
      });
    };

    const fileTypeError = () => screen.queryByText("Filformat ikke støttet");
    const fileNameError = () => screen.queryByText("Filen har for langt navn");

    await expect(fileTypeError()).toBeNull();
    await expect(fileNameError()).toBeNull();

    uploadFile("filename.txt", "text/plain");
    await waitFor(async () => {
      await expect(fileTypeError()).toBeInTheDocument();
    });

    uploadFile(
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in diam semper, tempus sapien nec, scelerisque dolor. Fusce non elit elementum, commodo leo vel, efficitur enim. Maecenas eu egestas lectus, ut eleifend ipsum. Ut a semper quam.pdf",
      "application/pdf",
    );
    await waitFor(async () => {
      await expect(fileNameError()).toBeInTheDocument();
    });
  },
};
