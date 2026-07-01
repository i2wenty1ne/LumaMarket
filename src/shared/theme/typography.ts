export const fontSize = {
  xs: 11,
  sm: 12,
  md: 13,
  base: 14,
  lg: 15,
  xl: 16,
  xxl: 17,
  section: 18,
  productVisual: 20,
  modalTitle: 22,
  total: 24,
  screenTitle: 30,
  successTitle: 36,
  successIcon: 42,
  display: 48,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '700',
  bold: '800',
  heavy: '900',
} as const;

export const lineHeight = {
  tabLabel: 15,
  check: 18,
  bodySmall: 18,
  tabIcon: 18,
  quantityControl: 21,
  body: 22,
  searchIcon: 24,
  successSubtitle: 25,
  welcomeSubtitle: 27,
  successTitle: 42,
  successIcon: 48,
  display: 54,
} as const;

export const typography = {
  display: {
    fontSize: fontSize.display,
    fontWeight: fontWeight.bold,
    letterSpacing: 0,
    lineHeight: lineHeight.display,
  },
  screenTitle: {
    fontSize: fontSize.screenTitle,
    fontWeight: fontWeight.heavy,
  },
  catalogTitle: {
    fontSize: fontSize.screenTitle,
    fontWeight: fontWeight.bold,
    letterSpacing: 0,
  },
  successTitle: {
    fontSize: fontSize.successTitle,
    fontWeight: fontWeight.heavy,
    letterSpacing: 0,
    lineHeight: lineHeight.successTitle,
  },
  sectionTitle: {
    fontSize: fontSize.section,
    fontWeight: fontWeight.heavy,
  },
  modalTitle: {
    fontSize: fontSize.modalTitle,
    fontWeight: fontWeight.heavy,
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.heavy,
  },
  cardTitleStrong: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  body: {
    fontSize: fontSize.base,
  },
  welcomeBody: {
    fontSize: fontSize.section,
    lineHeight: lineHeight.welcomeSubtitle,
  },
  bodyLarge: {
    fontSize: fontSize.xxl,
    lineHeight: lineHeight.successSubtitle,
  },
  bodySmall: {
    fontSize: fontSize.md,
    lineHeight: lineHeight.bodySmall,
  },
  bodySmallStrong: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  caption: {
    fontSize: fontSize.sm,
  },
  captionStrong: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  tiny: {
    fontSize: fontSize.xs,
  },
  tinyStrong: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
  },
  button: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
  },
  smallButton: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  tabLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight.tabLabel,
  },
  tabIcon: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.heavy,
    lineHeight: lineHeight.tabIcon,
  },
  icon: {
    fontSize: fontSize.productVisual,
    fontWeight: fontWeight.heavy,
  },
  productVisual: {
    fontSize: fontSize.productVisual,
    fontWeight: fontWeight.heavy,
  },
  searchIcon: {
    fontSize: fontSize.modalTitle,
    fontWeight: fontWeight.heavy,
    lineHeight: lineHeight.searchIcon,
  },
  quantityControl: {
    fontSize: fontSize.section,
    fontWeight: fontWeight.heavy,
    lineHeight: lineHeight.quantityControl,
  },
  removeControl: {
    fontSize: fontSize.productVisual,
    fontWeight: fontWeight.heavy,
    lineHeight: lineHeight.quantityControl,
  },
  price: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.heavy,
  },
  amount: {
    fontSize: fontSize.total,
    fontWeight: fontWeight.heavy,
  },
  metricValue: {
    fontSize: fontSize.section,
    fontWeight: fontWeight.heavy,
  },
  successIcon: {
    fontSize: fontSize.successIcon,
    fontWeight: fontWeight.heavy,
    lineHeight: lineHeight.successIcon,
  },
  optionCheck: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.heavy,
    lineHeight: lineHeight.check,
  },
} as const;
