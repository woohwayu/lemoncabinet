import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("renders a textarea", () => {
    render(<Textarea aria-label="Description" />);

    expect(
      screen.getByRole("textbox", { name: "Description" }),
    ).toBeTruthy();
  });

  it("uses md size by default", () => {
    render(<Textarea aria-label="Description" />);

    expect(
      screen.getByRole("textbox").getAttribute("data-size"),
    ).toBe("md");
  });

  it("supports sm size", () => {
    render(<Textarea size="sm" aria-label="Description" />);

    expect(
      screen.getByRole("textbox").getAttribute("data-size"),
    ).toBe("sm");
  });

  it("allows multiline input", async () => {
    const user = userEvent.setup();

    render(<Textarea aria-label="Description" />);

    const textarea = screen.getByRole("textbox");

    await user.type(textarea, "First line{enter}Second line");

    expect((textarea as HTMLTextAreaElement).value).toBe(
      "First line\nSecond line",
    );
  });

  it("supports disabled state", () => {
    render(<Textarea disabled aria-label="Description" />);

    expect(
      (screen.getByRole("textbox") as HTMLTextAreaElement).disabled,
    ).toBe(true);
  });

  it("supports controlled value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Textarea
        aria-label="Description"
        value="Fixed"
        onChange={onChange}
      />,
    );

    await user.type(screen.getByRole("textbox"), "A");

    expect(onChange).toHaveBeenCalled();
    expect(
      (screen.getByRole("textbox") as HTMLTextAreaElement).value,
    ).toBe("Fixed");
  });
});