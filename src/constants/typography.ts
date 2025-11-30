import { TextStyle } from 'react-native';

// Lato font family (available weights: 400, 700, 900)
const FONT_FAMILY = 'Lato';

// Available font weights for Lato
export const FONT_WEIGHTS = {
  REGULAR: '400' as TextStyle['fontWeight'],
  BOLD: '700' as TextStyle['fontWeight'],
  BLACK: '900' as TextStyle['fontWeight'],
} as const;

// Available font sizes (12px to 24px with 2px gaps)
export const FONT_SIZES = {
  XS: 12,
  SM: 14,
  MD: 16,
  LG: 18,
  XL: 20,
  XXL: 22,
  XXXL: 24,
} as const;

// Semantic Typography Styles
export const TYPOGRAPHY = {
  // Headers
  H1: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.XXXL, // 24px
    fontWeight: FONT_WEIGHTS.BOLD, // 700
    lineHeight: 32,
  },

  H2: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.XXL, // 22px
    fontWeight: FONT_WEIGHTS.BOLD, // 700
    lineHeight: 28,
  },

  H3: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.XL, // 20px
    fontWeight: FONT_WEIGHTS.BOLD, // 700
    lineHeight: 26,
  },

  H4: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.LG, // 18px
    fontWeight: FONT_WEIGHTS.BOLD, // 700
    lineHeight: 24,
  },

  // Body Text
  BODY1: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.MD, // 16px
    fontWeight: FONT_WEIGHTS.REGULAR, // 400
    lineHeight: 24,
  },

  BODY2: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.SM, // 14px
    fontWeight: FONT_WEIGHTS.REGULAR, // 400
    lineHeight: 20,
  },

  // UI Elements
  BUTTON: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.SM, // 14px
    fontWeight: FONT_WEIGHTS.BOLD, // 700
    lineHeight: 16,
  },

  CAPTION: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.XS, // 12px
    fontWeight: FONT_WEIGHTS.REGULAR, // 400
    lineHeight: 16,
  },

  OVERLINE: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.XS, // 12px
    fontWeight: FONT_WEIGHTS.BLACK, // 900
    lineHeight: 16,
  },

  // Large Display Text
  SUBTITLE1: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.MD, // 16px
    fontWeight: FONT_WEIGHTS.BOLD, // 700
    lineHeight: 24,
  },

  SUBTITLE2: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZES.SM, // 14px
    fontWeight: FONT_WEIGHTS.BOLD, // 700
    lineHeight: 20,
  },
} as const;

// Type definitions for better TypeScript support
export type TypographyKeys = keyof typeof TYPOGRAPHY;
export type FontSizeKeys = keyof typeof FONT_SIZES;
export type FontWeightKeys = keyof typeof FONT_WEIGHTS;
