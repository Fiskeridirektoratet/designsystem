import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";

import { PaginationOld } from "./PaginationOld";

it("Has pagination", () => {
  const { container } = render(<PaginationOld totalNumberOfElements={25} />);

  expect(screen.getByText(/Viser 1-10 av 25/)).toBeInTheDocument();
  expect(
    screen.getByRole("button", {
      name: "Set table page size to 10",
    }),
  ).toHaveClass("fdir-pagination__page-sizes--selected");

  expect(container).toMatchSnapshot();
});

it("Shows correct information when 0 elements", () => {
  render(<PaginationOld totalNumberOfElements={0} />);

  expect(screen.queryByText(/Viser 0-0 av 0/)).toBeInTheDocument();
  expect(
    screen.queryByRole("button", {
      name: "Set table page size to 10",
    }),
  ).toHaveClass("fdir-pagination__page-sizes--selected");

  expect(
    screen.getByRole("button", {
      name: "Navigate to previous page.",
    }),
  ).toBeDisabled();
  expect(
    screen.getByRole("button", {
      name: "Navigate to next page.",
    }),
  ).toBeDisabled();
});

it("Can change page size", async () => {
  render(<PaginationOld totalNumberOfElements={75} />);

  expect(screen.getByText(/Viser 1-10 av 75/)).toBeInTheDocument();
  expect(
    screen.getByRole("button", {
      name: "Set table page size to 10",
    }),
  ).toHaveClass("fdir-pagination__page-sizes--selected");

  await userEvent.click(
    screen.getByRole("button", {
      name: "Set table page size to 25",
    }),
  );
  expect(screen.getByText(/Viser 1-25 av 75/)).toBeInTheDocument();

  await userEvent.click(
    screen.getByRole("button", {
      name: "Set table page size to 50",
    }),
  );
  expect(screen.getByText(/Viser 1-50 av 75/)).toBeInTheDocument();
});

it("Can select from all pages when there are few enough pages", () => {
  render(<PaginationOld totalNumberOfElements={68} />);

  expect(
    screen.getByRole("button", {
      name: "Navigate to previous page.",
    }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Navigate to page 1.",
    }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Navigate to page 2.",
    }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Navigate to page 3.",
    }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Navigate to page 4.",
    }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Navigate to page 5.",
    }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Navigate to page 6.",
    }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Navigate to page 7.",
    }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Navigate to next page.",
    }),
  ).toBeInTheDocument();
});

it("Disables selection of the current page", () => {
  render(<PaginationOld totalNumberOfElements={14} />);

  expect(
    screen.getByRole("button", {
      name: "Navigate to page 1.",
    }),
  ).toBeDisabled();
});

it("Shows a limited amount of elements on the last page if less than 10 elements", async () => {
  render(<PaginationOld totalNumberOfElements={14} />);

  await userEvent.click(
    screen.getByRole("button", {
      name: "Navigate to next page.",
    }),
  );

  expect(screen.getByText(/Viser 11-14 av 14/)).toBeInTheDocument();
});

it("Can navigate forward", async () => {
  render(<PaginationOld totalNumberOfElements={25} />);

  expect(screen.getByText(/Viser 1-10 av 25/)).toBeInTheDocument();

  await userEvent.click(
    screen.getByRole("button", {
      name: "Navigate to next page.",
    }),
  );

  expect(screen.getByText(/Viser 11-20 av 25/)).toBeInTheDocument();
});

it("Can navigate backwards", async () => {
  render(<PaginationOld totalNumberOfElements={25} />);

  expect(screen.getByText(/Viser 1-10 av 25/)).toBeInTheDocument();

  await userEvent.click(
    screen.getByRole("button", {
      name: "Navigate to page 3.",
    }),
  );

  expect(screen.getByText(/Viser 21-25 av 25/)).toBeInTheDocument();

  await userEvent.click(
    screen.getByRole("button", {
      name: "Navigate to previous page.",
    }),
  );

  expect(screen.getByText(/Viser 11-20 av 25/)).toBeInTheDocument();
});

it("Cannot go to next page when on the last page", async () => {
  render(<PaginationOld totalNumberOfElements={68} />);

  await userEvent.click(
    screen.getByRole("button", {
      name: "Navigate to page 7.",
    }),
  );

  expect(
    screen.getByRole("button", {
      name: "Navigate to next page.",
    }),
  ).toBeDisabled();
});

it("Cannot go to previous page when on the first page", async () => {
  render(<PaginationOld totalNumberOfElements={68} />);

  await userEvent.click(
    screen.getByRole("button", {
      name: "Navigate to page 1.",
    }),
  );

  expect(
    screen.getByRole("button", {
      name: "Navigate to previous page.",
    }),
  ).toBeDisabled();
});

function assertPageSelectionButtons(name: string) {
  return screen.getByRole("button", {
    name: `Navigate to page ${name}.`,
  });
}

it("Can select first few pages and the very last page when enough pages", () => {
  render(<PaginationOld totalNumberOfElements={98} />);

  ["1", "2", "3", "4", "10"].forEach((name) => {
    expect(assertPageSelectionButtons(name)).toBeInTheDocument();
  });
});

it("Can select last few pages and the very first page when enough pages and the last page is selected", async () => {
  render(<PaginationOld totalNumberOfElements={98} />);

  await userEvent.click(
    screen.getByRole("button", {
      name: "Navigate to page 10.",
    }),
  );

  ["1", "7", "8", "9", "10"].forEach((name) => {
    expect(assertPageSelectionButtons(name)).toBeInTheDocument();
  });
});

it("Always show the first page, last page and previous and next page relative to the current page", async () => {
  render(<PaginationOld totalNumberOfElements={98} />);

  await userEvent.click(
    screen.getByRole("button", {
      name: "Navigate to page 5.",
    }),
  );

  ["1", "4", "5", "6", "10"].forEach((name) => {
    expect(assertPageSelectionButtons(name)).toBeInTheDocument();
  });
});

it("Changes page to the correct page when changing page size", async () => {
  render(<PaginationOld totalNumberOfElements={160} />);

  await userEvent.click(
    screen.getByRole("button", {
      name: "Navigate to page 5.",
    }),
  );

  await userEvent.click(
    screen.getByRole("button", {
      name: "Navigate to page 6.",
    }),
  );

  expect(screen.getByText(/Viser 51-60 av 160/)).toBeInTheDocument();

  await userEvent.click(
    screen.getByRole("button", {
      name: "Set table page size to 50",
    }),
  );

  expect(screen.getByText(/Viser 51-100 av 160/)).toBeInTheDocument();

  await userEvent.click(
    screen.getByRole("button", {
      name: "Set table page size to 25",
    }),
  );

  expect(screen.getByText(/Viser 51-75 av 160/)).toBeInTheDocument();
});

it("Can choose other pages in edge case where page 4 is selected when total divided by page size is 8", () => {
  render(<PaginationOld totalNumberOfElements={200} initialPageSize={25} pageNr={4} />);

  expect(
    screen.getByRole("button", {
      name: "Navigate to page 5.",
    }),
  ).toBeInTheDocument();
});
