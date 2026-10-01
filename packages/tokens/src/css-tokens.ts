import { radius } from './radius.js';
import { semanticColors } from './semantic-color.js';
import { spacing } from './spacing.js';
import { fontSize, fontWeight, lineHeight } from './typography.js';

export const cssTokens = {
  color: semanticColors,
  spacing,
  radius,
  fontSize,
  fontWeight,
  lineHeight,
} as const;
