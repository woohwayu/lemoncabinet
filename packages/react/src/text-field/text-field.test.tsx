import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { TextField } from "./text-field";

describe("TextField", () => {
  it("associates the label with the input", () => {
    render(
      <TextField
        label="이메일"
        placeholder="name@example.com"
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이메일",
    });

    expect(input).toBeTruthy();
  });

  it("associates the description with the input", () => {
    render(
      <TextField
        label="이메일"
        description="업무용 이메일을 입력하세요."
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이메일",
    });

    const description = screen.getByText(
      "업무용 이메일을 입력하세요.",
    );

    expect(
      input.getAttribute("aria-describedby"),
    ).toBe(description.id);
  });

  it("associates the error message and marks the input invalid", () => {
    render(
      <TextField
        label="이메일"
        errorMessage="올바른 이메일을 입력하세요."
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이메일",
    });

    const error = screen.getByText(
      "올바른 이메일을 입력하세요.",
    );

    expect(
      input.getAttribute("aria-invalid"),
    ).toBe("true");

    expect(
      input.getAttribute("aria-describedby"),
    ).toBe(error.id);
  });

  it("associates both description and error with the input", () => {
    render(
      <TextField
        label="이메일"
        description="업무용 이메일을 입력하세요."
        errorMessage="올바른 이메일을 입력하세요."
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이메일",
    });

    const description = screen.getByText(
      "업무용 이메일을 입력하세요.",
    );

    const error = screen.getByText(
      "올바른 이메일을 입력하세요.",
    );

    expect(
      input.getAttribute("aria-describedby"),
    ).toBe(`${description.id} ${error.id}`);
  });

  it("uses the provided id", () => {
    render(
      <TextField
        id="email"
        label="이메일"
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이메일",
    });

    expect(input.getAttribute("id")).toBe("email");
  });

  it("forwards required to the input", () => {
    render(
      <TextField
        label="이메일"
        required
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "이메일",
    });

    expect(
      (input as HTMLInputElement).required,
    ).toBe(true);
  });

  it("forwards ref to the input", () => {
    const ref =
      createRef<HTMLInputElement>();

    render(
      <TextField
        ref={ref}
        label="이메일"
      />,
    );

    expect(
      ref.current instanceof HTMLInputElement,
    ).toBe(true);
  });
});