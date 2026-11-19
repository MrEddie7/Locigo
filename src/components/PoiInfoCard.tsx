import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { categoryById } from "../data/pois";
import { formatDistance } from "../utils/geo";
import { colors, fontSize, radius, spacing } from "../theme/theme";
import type { Poi } from "../types/poi";

interface Props {
  poi: Poi;
  distance: number | null;
  onClose: () => void;
  onOpen: () => void;
}

export function PoiInfoCard({ poi, distance, onClose, onOpen }: Props) {
  const category = categoryById[poi.category];

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={[styles.categoryBadge, { borderColor: category.color }]}>
          <MaterialCommunityIcons name={category.icon} size={13} color={category.color} />
          <Text style={[styles.categoryLabel, { color: category.color }]}>{category.label}</Text>
        </View>

        <Pressable
          onPress={onClose}
          hitSlop={10}
          style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Fechar cartão"
        >
          <MaterialCommunityIcons name="close" size={18} color={colors.textMuted} />
        </Pressable>
      </View>

      <View style={styles.content}>
        <Image source={poi.image} style={styles.image} />

        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={2}>
            {poi.name}
          </Text>

          <View style={styles.metaRow}>
            <MaterialCommunityIcons name="map-marker-outline" size={14} color={colors.textMuted} />
            <Text style={styles.metaText} numberOfLines={1}>
              {formatDistance(distance)}
              {poi.year ? ` · desde ${poi.year}` : ""}
            </Text>
          </View>

          <Text style={styles.description} numberOfLines={2}>
            {poi.shortDescription}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={onOpen}
        style={({ pressed }) => [styles.openButton, pressed && styles.pressed]}
        accessibilityRole="button"
      >
        <Text style={styles.openButtonText}>Ver detalhes e curiosidades</Text>
        <MaterialCommunityIcons name="arrow-right" size={18} color={colors.background} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: "#000000",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 14,
    gap: spacing.md,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
    borderWidth: 1,
    backgroundColor: "rgba(255, 255, 255, 0.04)",
  },
  categoryLabel: {
    fontSize: fontSize.caption,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flexDirection: "row",
    gap: spacing.md,
  },
  image: {
    width: 96,
    height: 96,
    borderRadius: radius.md,
    backgroundColor: colors.cardElevated,
  },
  info: {
    flex: 1,
    gap: 5,
  },
  name: {
    color: colors.text,
    fontSize: fontSize.subtitle,
    fontWeight: "700",
    lineHeight: 21,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    color: colors.textMuted,
    fontSize: fontSize.small,
    flex: 1,
  },
  description: {
    color: colors.textSecondary,
    fontSize: fontSize.small,
    lineHeight: 18,
  },
  openButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingVertical: 12,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  openButtonText: {
    color: colors.background,
    fontSize: fontSize.body,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.8,
  },
});
