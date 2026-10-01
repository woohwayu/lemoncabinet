import { primitiveColors } from './color.js';

export const semanticColors = {
  text: {
    primary: primitiveColors.gray[900],
    secondary: primitiveColors.gray[500],
    inverse: primitiveColors.white,
  },
  background: {
    default: primitiveColors.white,
    subtle: primitiveColors.gray[50],
  },
  border: {
    default: primitiveColors.gray[100],
  },
  action: {
    primary: primitiveColors.blue[600],
    primaryHover: primitiveColors.blue[700],
    danger: primitiveColors.red[600],
  },
  focus: {
    ring: primitiveColors.blue[600],
  },
} as const;
