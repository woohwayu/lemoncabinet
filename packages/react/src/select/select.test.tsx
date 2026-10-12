import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

function TestSelect({
  onValueChange,
}: {
  onValueChange?: (value: string) => void;
}) {
  return (
    <Select onValueChange={onValueChange}>
      <SelectTrigger aria-label="Department">
        <SelectValue placeholder="Select a department" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="design">Design</SelectItem>
        <SelectItem value="frontend">Frontend</SelectItem>
      </SelectContent>
    </Select>
  );
}

describe("Select", () => {
  it("renders the trigger", () => {
    render(<TestSelect />);

    expect(
      screen.getByRole("combobox", { name: "Department" }),
    ).toBeTruthy();
  });

  it("renders the placeholder", () => {
    render(<TestSelect />);

    expect(
      screen.getByText("Select a department"),
    ).toBeTruthy();
  });

  it("opens options when the trigger is clicked", async () => {
    const user = userEvent.setup();

    render(<TestSelect />);

    await user.click(
      screen.getByRole("combobox", { name: "Department" }),
    );

    expect(
      screen.getByRole("option", { name: "Design" }),
    ).toBeTruthy();

    expect(
      screen.getByRole("option", { name: "Frontend" }),
    ).toBeTruthy();
  });

  it("changes the selected value", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <TestSelect onValueChange={onValueChange} />,
    );

    await user.click(
      screen.getByRole("combobox", { name: "Department" }),
    );

    await user.click(
      screen.getByRole("option", { name: "Design" }),
    );

    expect(onValueChange).toHaveBeenCalledWith("design");
  });

  it("supports disabled items", async () => {
    const user = userEvent.setup();

    render(
      <Select>
        <SelectTrigger aria-label="Department">
          <SelectValue placeholder="Select a department" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="design" disabled>
            Design
          </SelectItem>
        </SelectContent>
      </Select>,
    );

    await user.click(
      screen.getByRole("combobox", { name: "Department" }),
    );

    const option = screen.getByRole("option", {
      name: "Design",
    });

    expect(option.hasAttribute("data-disabled")).toBe(true);
  });
});