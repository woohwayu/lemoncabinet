import { render, screen } from '@testing-library/react';
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import {
  describe, expect, it, vi,
} from 'vitest';

import { Input } from './input';

describe("Input", () => {
  it("renders an input", () => {
    render(<Input aria-label="이름" />);

    const input = screen.getByRole('textbox', {
      name: '이름',
    });

    expect(input).toBeTruthy();
  });

  it("allow the user to enter text", async () => {
    const user = userEvent.setup();

    render(<Input aria-label="이름" />);

    const input = screen.getByRole('textbox', {
      name: '이름',
    });

    await user.type(input, 'LemonCabinet');

    expect(
      (input as HTMLInputElement).value,
    ).toBe('LemonCabinet');
  });

  it("applies size", () => {
    render(
      <Input
        aria-label="이름"
        size="sm"
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이름",
    });

    expect(input.getAttribute("data-size")).toBe("sm");
  });

  it("supports disabled", () => {
    render(
      <Input
        aria-label="이름"
        disabled
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이름",
    });

    expect(
      (input as HTMLInputElement).disabled,
    ).toBe(true);
  });

  it("forwards native input props", () => {
    render(
      <Input
        aria-label="이름"
        name="username"
        placeholder="이름을 입력하세요"
        required
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이름",
    });

    expect(input.getAttribute("name")).toBe("username");
    expect(input.getAttribute("placeholder")).toBe(
      "이름을 입력하세요",
    );
    expect(
      (input as HTMLInputElement).required,
    ).toBe(true);
  });

  it("merges custom className", () => {
    render(
      <Input
        aria-label="이름"
        className="custom-input"
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이름",
    });

    expect(input.classList.contains("lc-input")).toBe(true);
    expect(input.classList.contains("custom-input")).toBe(true);
  });

  it("calls onChange when the user types", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <Input
        aria-label="이름"
        onChange={handleChange}
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이름",
    });

    await user.type(input, "A");

    expect(handleChange).toHaveBeenCalled();
  });

  it("forwards aria-invalid", () => {
    render(
      <Input
        aria-label="이름"
        aria-invalid="true"
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이름",
    });

    expect(
      input.getAttribute("aria-invalid"),
    ).toBe("true");
  });

  it("exposes the native input through ref", () => {
    const ref =
      createRef<HTMLInputElement>();

    render(
      <Input
        ref={ref}
        placeholder="이메일"
      />,
    );

    expect(
      ref.current instanceof HTMLInputElement,
    ).toBe(true);

    expect(
      ref.current?.getAttribute("placeholder"),
    ).toBe("이메일");
  });
});