import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Input } from "../input/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select/select";
import { Textarea } from "../textarea/textarea";
import {
  FormControl,
  FormDescription,
  FormField,
  FormLabel,
  FormMessage,
} from "./form-field";

describe("FormField", () => {
  it("connects label to input", () => {
    render(
      <FormField>
        <FormLabel>이름</FormLabel>
        <FormControl>
          <Input />
        </FormControl>
      </FormField>,
    );

    expect(screen.getByRole("textbox", { name: "이름" })).toBeTruthy();
  });

  it("connects description to textarea", () => {
    render(
      <FormField hasDescription>
        <FormLabel>설명</FormLabel>
        <FormControl>
          <Textarea />
        </FormControl>
        <FormDescription>내용을 입력하세요.</FormDescription>
      </FormField>,
    );

    const textarea = screen.getByRole("textbox", { name: "설명" });
    const description = screen.getByText("내용을 입력하세요.");

    expect(
      textarea.getAttribute("aria-describedby")?.split(" "),
    ).toContain(description.id);
  });

  it("connects error message when invalid", () => {
    render(
      <FormField invalid hasMessage>
        <FormLabel>이름</FormLabel>
        <FormControl>
          <Input />
        </FormControl>
        <FormMessage>필수 입력 항목입니다.</FormMessage>
      </FormField>,
    );

    const input = screen.getByRole("textbox", { name: "이름" });
    const message = screen.getByText("필수 입력 항목입니다.");

    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(
      input.getAttribute("aria-describedby")?.split(" "),
    ).toContain(message.id);
  });

  it("connects label to select", () => {
    render(
      <FormField>
        <FormLabel>부서</FormLabel>
        <Select>
          <FormControl>
            <SelectTrigger>
              <SelectValue placeholder="부서 선택" />
            </SelectTrigger>
          </FormControl>
          <SelectContent>
            <SelectItem value="design">디자인</SelectItem>
          </SelectContent>
        </Select>
      </FormField>,
    );

    expect(
      screen.getByRole("combobox", { name: "부서" }),
    ).toBeTruthy();
  });

  it("does not reference absent description or message", () => {
    render(
      <FormField>
        <FormLabel>이름</FormLabel>
        <FormControl>
          <Input />
        </FormControl>
      </FormField>,
    );

    const input = screen.getByRole("textbox", { name: "이름" });

    expect(input.hasAttribute("aria-describedby")).toBe(false);
    expect(input.hasAttribute("aria-invalid")).toBe(false);
  });

  it("preserves a custom aria-describedby value", () => {
    render(
      <>
        <p id="external-help">외부 도움말</p>
        <FormField hasDescription>
          <FormLabel>이름</FormLabel>
          <FormControl>
            <Input aria-describedby="external-help" />
          </FormControl>
          <FormDescription>이름을 입력하세요.</FormDescription>
        </FormField>
      </>,
    );

    const input = screen.getByRole("textbox", { name: "이름" });
    const ids = input.getAttribute("aria-describedby")?.split(" ");

    expect(ids).toContain("external-help");
    expect(ids).toContain(screen.getByText("이름을 입력하세요.").id);
  });
});