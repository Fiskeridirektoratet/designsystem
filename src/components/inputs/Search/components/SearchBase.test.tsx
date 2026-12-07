import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SearchBase } from "./SearchBase";

it("should not accept user input when disabled", async () => {
  render(<SearchBase disabled />);

  const searchbox = screen.getAllByRole<HTMLInputElement>("searchbox")[0];

  await userEvent.tab();
  const userInput = "Custom search string æøå";
  await userEvent.keyboard(userInput);
  expect(searchbox.value).toEqual("");
});

it("should accept user input", async () => {
  render(<SearchBase />);

  const searchbox = screen.getAllByRole<HTMLInputElement>("searchbox")[0];

  await userEvent.tab();
  const userInput = "Custom search string æøå";
  await userEvent.keyboard(userInput);
  expect(searchbox.value).toEqual(userInput);
});

it("should trigger onChange on user input", async () => {
  const changeHandler = vi.fn<() => void>();
  render(<SearchBase onChange={changeHandler} />);

  await userEvent.tab();
  const userInput = "æøå";
  await userEvent.keyboard(userInput);
  expect(changeHandler).toHaveBeenCalledTimes(3);
});

it("should call onSearch on search button click", async () => {
  const searchHandler = vi.fn<() => void>();

  render(<SearchBase onSearch={searchHandler} />);
  await userEvent.tab();
  const userInput = "æøå";
  await userEvent.keyboard(userInput);

  const button = screen.getAllByRole<HTMLButtonElement>("button", { name: "Søk" })[0];
  await userEvent.click(button);
  expect(searchHandler).toHaveBeenCalledWith("æøå");
});

it("should call onSearch on Enter key press in search input field", async () => {
  const searchHandler = vi.fn<() => void>();

  render(<SearchBase onSearch={searchHandler} />);

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  expect(searchHandler).toHaveBeenCalledWith("");
});

it("should not submit form on search button click", async () => {
  const submitHandler = vi.fn<() => void>();

  render(
    <form onSubmit={submitHandler}>
      <SearchBase />
    </form>,
  );
  await userEvent.tab();
  const userInput = "æøå";
  await userEvent.keyboard(userInput);

  const button = screen.getAllByRole<HTMLButtonElement>("button", { name: "Søk" })[0];
  await userEvent.click(button);
  expect(submitHandler).not.toHaveBeenCalled();
});

it("should not submit form on Enter key press in search input field", async () => {
  const submitHandler = vi.fn<() => void>();

  render(
    <form onSubmit={submitHandler}>
      <SearchBase />
    </form>,
  );

  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  expect(submitHandler).not.toHaveBeenCalled();
});

it("should display defaultSelectedItem initially", async () => {
  render(<SearchBase defaultSelectedItem={{ label: "Initial string", value: "Initial string" }} />);

  const searchbox = screen.getAllByRole<HTMLInputElement>("searchbox")[0];
  expect(searchbox.value).toEqual("Initial string");
});

it("should call onSearch with defaultSelectedItem when clicking search button", async () => {
  const searchHandler = vi.fn<() => void>();

  render(
    <SearchBase
      onSearch={searchHandler}
      usesExternalResultDisplay
      defaultSelectedItem={{ label: "Initial string", value: "Initial string" }}
    />,
  );

  const searchbox = screen.getAllByRole<HTMLInputElement>("searchbox")[0];
  const button = screen.getAllByRole<HTMLButtonElement>("button", { name: "Søk" })[0];
  await userEvent.click(button);
  expect(searchHandler).toHaveBeenCalledWith("Initial string");
  expect(searchbox.value).toEqual("Initial string");
});

it("should switch from defaultSelectedItem to user input in component and callbacks when getting input onSearch", async () => {
  const searchHandler = vi.fn<() => void>();

  render(
    <SearchBase
      onSearch={searchHandler}
      defaultSelectedItem={{ label: "Initial string", value: "Initial string" }}
    />,
  );

  await userEvent.tab();
  const userInput = "æøå";
  await userEvent.keyboard(userInput);

  const button = screen.getAllByRole<HTMLButtonElement>("button", { name: "Søk" })[0];
  await userEvent.click(button);
  expect(searchHandler).toHaveBeenCalledWith("æøå");
});

it("should switch from defaultSelectedItem to user input in component and callbacks when getting input with onChange", async () => {
  const changeHandler = vi.fn<() => void>();

  render(
    <SearchBase
      onChange={changeHandler}
      defaultSelectedItem={{ label: "Initial string", value: "Initial string" }}
    />,
  );

  const searchbox = screen.getAllByRole<HTMLInputElement>("searchbox")[0];

  await userEvent.tab();
  const userInput = "æøå";
  await userEvent.keyboard(userInput);
  expect(changeHandler).toHaveBeenCalledTimes(3);
  expect(searchbox.value).toEqual("æøå");
});

describe("multi select", () => {
  it("should accept user input", async () => {
    render(<SearchBase isMultiSelect />);

    const searchbox = screen.getAllByRole<HTMLInputElement>("searchbox")[0];

    await userEvent.tab();
    const userInput = "Custom search string æøå";
    await userEvent.keyboard(userInput);
    expect(searchbox.value).toEqual(userInput);
  });

  it("should trigger onChange on user input", async () => {
    const changeHandler = vi.fn<() => void>();
    render(<SearchBase isMultiSelect onChange={changeHandler} />);

    await userEvent.tab();
    const userInput = "æøå";
    await userEvent.keyboard(userInput);
    expect(changeHandler).toHaveBeenCalledTimes(3);
  });

  it("should call onSearch on search button click", async () => {
    const searchHandler = vi.fn<() => void>();

    render(<SearchBase isMultiSelect onSearch={searchHandler} usesExternalResultDisplay />);

    await userEvent.tab();
    const userInput = "æøå";
    await userEvent.keyboard(userInput);

    const button = screen.getAllByRole<HTMLButtonElement>("button", { name: "Søk" })[0];
    await userEvent.click(button);
    expect(searchHandler).toHaveBeenCalledWith("æøå");
  });
});

describe("keyboard navigation", () => {
  const options = [
    { label: "First", value: "1" },
    { label: "Second", value: "2" },
    { label: "Third", value: "3" },
  ];

  it("single select: ArrowDown/ArrowUp moves focus through options and input field, and loops", async () => {
    render(<SearchBase searchResults={options} isResultsListBoxOpenInitially />);

    const searchbox = screen.getAllByRole<HTMLInputElement>("searchbox")[0];

    await userEvent.tab();
    expect(searchbox).toHaveFocus();

    expect(screen.getByRole("listbox")).toBeInTheDocument();
    const optionEls = screen.getAllByRole<HTMLElement>("option");

    await userEvent.keyboard("{ArrowDown}");
    expect(optionEls[0]).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    expect(optionEls[1]).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    expect(optionEls[2]).toHaveFocus();

    // At end -> loop back to input
    await userEvent.keyboard("{ArrowDown}");
    expect(searchbox).toHaveFocus();

    // From input + ArrowUp -> last option
    await userEvent.keyboard("{ArrowUp}");
    expect(optionEls[2]).toHaveFocus();
  });

  it("single select: should allow typing spaces in input even when results are open", async () => {
    render(<SearchBase searchResults={options} isResultsListBoxOpenInitially />);

    const searchbox = screen.getAllByRole<HTMLInputElement>("searchbox")[0];
    await userEvent.tab();

    await userEvent.keyboard("Hello World");
    expect(searchbox.value).toEqual("Hello World");
  });

  it("single select: Escape closes the results list", async () => {
    render(<SearchBase searchResults={options} isResultsListBoxOpenInitially />);

    const searchbox = screen.getAllByRole<HTMLInputElement>("searchbox")[0];
    await userEvent.tab();

    expect(screen.getByRole("listbox")).toBeInTheDocument();

    await userEvent.keyboard("{Escape}");

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(searchbox).toHaveFocus();
  });
});
