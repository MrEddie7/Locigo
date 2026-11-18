import { StyleSheet } from "react-native";
import { colors, FONT_SIZE, SPACING, BORDER_RADIUS } from "./colors";

export const theme = {
  colors,
  fonts: FONTS,
  fontSize: FONT_SIZE,
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
};

export const styles = StyleSheet.create({
  // Mão única de componção visual. Todas as telas usam esses tokens.
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
  rowSpace: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  textCenter: {
    textAlign: "center",
  },
  flex1: {
    flex: 1,
  },
  fullWidth: {
    width: "100%",
  },
  fullHeight: {
    height: "100%",
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: BORDER_RADIUS.md,
    overflow: "hidden",
  },
  cardContent: {
    padding: SPACING.md,
  },
  textPrimary: {
    color: colors.text,
  },
  textSecondary: {
    color: colors.textSecondary,
  },
  textTertiary: {
    color: colors.textTertiary,
  },
  textError: {
    color: colors.error,
  },
  textSuccess: {
    color: colors.success,
  },
  textHeading: {
    fontSize: FONT_SIZE.heading,
    fontFamily: FONTS.heading,
    fontWeight: "800",
    color: colors.text,
  },
  textTitle: {
    fontSize: FONT_SIZE.title,
    fontFamily: FONTS.heading,
    fontWeight: "700",
    color: colors.text,
  },
  textSubtitle: {
    fontSize: FONT_SIZE.subtitle,
    fontFamily: FONTS.body,
    fontWeight: "600",
    color: colors.text,
  },
  textBody: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.body,
    color: colors.textSecondary,
  },
  textBodySm: {
    fontSize: FONT_SIZE.bodySm,
    fontFamily: FONTS.body,
    color: colors.textSecondary,
  },
  textCaption: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.caption,
    color: colors.textTertiary,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
  },
  buttonPrimaryDisabled: {
    backgroundColor: colors.textTertiary,
  },
  buttonSecondary: {
    backgroundColor: colors.surfaceLight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    color: colors.text,
    fontSize: FONT_SIZE.body,
  },
  inputFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceLight,
  },
  inputLabel: {
    fontSize: FONT_SIZE.caption,
    color: colors.textTertiary,
  },
  inputError: {
    borderColor: colors.error,
  },
  chipContainer: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  chip: {
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  chipSelected: {
    backgroundColor: colors.primary,
  },
  chipUnselected: {
    backgroundColor: colors.surfaceLight,
  },
  chipLabel: {
    fontSize: FONT_SIZE.bodySm,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  badge: {
    backgroundColor: colors.primary,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    fontSize: FONT_SIZE.badge,
    color: colors.text,
    fontWeight: "700",
  },
  avatar: {
    borderRadius: BORDER_RADIUS.full,
  },
  avatarSmall: {
    width: 40,
    height: 40,
  },
  avatarMedium: {
    width: 56,
    height: 56,
  },
  avatarLarge: {
    width: 80,
    height: 80,
  },
  imageCover: {
    width: "100%",
    height: "100%",
    borderRadius: BORDER_RADIUS.md,
  },
  imageThumb: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS.sm,
  },
  imageThumbSm: {
    width: 64,
    height: 64,
    borderRadius: BORDER_RADIUS.sm,
  },
  loadingSpinner: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingIndicator: {
    width: 24,
    height: 24,
    borderColor: colors.text,
    borderTopColor: colors.primary,
    borderRadius: BORDER_RADIUS.full,
  },
});
