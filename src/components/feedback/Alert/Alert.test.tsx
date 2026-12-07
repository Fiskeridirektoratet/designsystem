import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Alert } from "./Alert";

it("Renders without crashing", () => {
  const { container } = render(<Alert type="info" icon="Info" title="This is an alert message" />);
  expect(container).toMatchSnapshot();
});

it("Renders with all props set", () => {
  const { container } = render(
    <Alert
      closeButtonOnClick={() => ({ doSomething: "good" })}
      title="Title"
      type="info"
      icon="Info"
    >
      Text
    </Alert>,
  );
  expect(container).toMatchSnapshot();
});

it("Can override default props", () => {
  const { container } = render(
    <Alert type="danger" showCloseButton={false} icon="Check" title="Hello" />,
  );
  expect(container).toMatchSnapshot();
});

describe("Close button functionality", () => {
  it("Is not visible after close button is clicked with default onClick handler", async () => {
    render(
      <Alert title="My Close Button" type="info" icon="Info">
        Click the close button plz.
      </Alert>,
    );
    const closeButton = screen.getByRole("button");
    expect(closeButton).toBeInTheDocument();
    fireEvent.click(closeButton);
    await waitFor(() => expect(screen.queryByRole("button")).not.toBeInTheDocument());
  });

  it("Is not visible after close button is clicked with custom onClick handler", async () => {
    render(
      <Alert
        title="My Close Button"
        closeButtonOnClick={() => ({ doSomething: "like so" })}
        icon="Check"
        type="success"
      >
        Click the close button plz.
      </Alert>,
    );
    const closeButton = screen.getByRole("button");
    expect(closeButton).toBeInTheDocument();
    fireEvent.click(closeButton);
    await waitFor(() => expect(screen.queryByRole("button")).not.toBeInTheDocument());
  });
});
