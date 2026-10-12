import { createContext, useContext } from "react";

import type { RadioSize } from "../radio/radio";

type RadioGroupContextValue = {
  name: string;
  value?: string;
  onValueChange?: (value: string) => void;
  disabled: boolean;
  required: boolean;
  size: RadioSize;
  form?: string;
};

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export function useRadioGroupContext() {
  return useContext(RadioGroupContext);
}
