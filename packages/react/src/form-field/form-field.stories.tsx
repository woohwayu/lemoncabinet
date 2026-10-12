
import type { Meta, StoryObj } from "@storybook/react-vite";

import { Input } from "../input/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select/select";
import { Textarea } from "../textarea/textarea";

import {
  FormControl,
  FormDescription,
  FormField,
  FormLabel,
  FormMessage,
} from "./form-field";

const meta: Meta<typeof FormField> = {
  title: "Components/FormField",
  component: FormField,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const WithInput: Story = {
  render: () => (
    <FormField hasDescription>
      <FormLabel>이름</FormLabel>
      <FormControl>
        <Input placeholder="이름을 입력하세요" />
      </FormControl>
      <FormDescription>
        실명을 입력하세요.
      </FormDescription>
    </FormField>
  ),
};

export const WithTextarea: Story = {
  render: () => (
    <FormField hasDescription>
      <FormLabel>설명</FormLabel>
      <FormControl>
        <Textarea
          placeholder="설명을 입력하세요"
          rows={4}
        />
      </FormControl>
      <FormDescription>
        최대 500자까지 입력할 수 있습니다.
      </FormDescription>
    </FormField>
  ),
};

export const WithSelect: Story = {
  render: () => (
    <FormField hasDescription>
      <FormLabel>부서</FormLabel>
      <Select>
        <FormControl>
          <SelectTrigger>
            <SelectValue placeholder="부서 선택" />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          <SelectItem value="design">디자인</SelectItem>
          <SelectItem value="frontend">프론트엔드</SelectItem>
          <SelectItem value="planning">기획</SelectItem>
        </SelectContent>
      </Select>
      <FormDescription>
        소속 부서를 선택하세요.
      </FormDescription>
    </FormField>
  ),
};

export const Invalid: Story = {
  render: () => (
    <FormField invalid hasMessage>
      <FormLabel>이메일</FormLabel>
      <FormControl>
        <Input
          type="email"
          placeholder="example@email.com"
        />
      </FormControl>
      <FormMessage>
        올바른 이메일 주소를 입력하세요.
      </FormMessage>
    </FormField>
  ),
};

export const InvalidSelect: Story = {
  render: () => (
    <FormField invalid hasMessage>
      <FormLabel>부서</FormLabel>
      <Select>
        <FormControl>
          <SelectTrigger>
            <SelectValue placeholder="부서 선택" />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          <SelectItem value="design">디자인</SelectItem>
          <SelectItem value="frontend">프론트엔드</SelectItem>
        </SelectContent>
      </Select>
      <FormMessage>
        부서를 선택해야 합니다.
      </FormMessage>
    </FormField>
  ),
};
