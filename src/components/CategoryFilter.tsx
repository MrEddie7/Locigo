import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { CATEGORIES } from "../data/pois";
import { colors, fontSize, radius, spacing } from "../theme/theme";
import type { PoiCategoryId } from "../types/poi";

interface Props {
  selected: PoiCategoryId | null;
  counts: Record<PoiCategoryId, number>;
  onSelect: (category: PoiCategoryId | null) => void;
}

export function CategoryFilter({ selected, counts, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      style={styles.container}
    >
      <Chip
        label="Todos"
        count={Object.values(counts).reduce((total, value) => total + value, 0)}
        icon="map-marker-multiple"
        color={colors.primary}
        active={selected === null}
        onPress={() => onSelect(null)}
      />

      {CATEGORIES.map((category) => (
        <Chip
          key={category.id}
          label={category.pluralLabel}
          count={counts[category.id]}
          icon={category.icon}
          color={category.color}
          active={selected === category.id}
          onPress={() => onSelect(category.id)}
        />
      ))}
    </ScrollView>
  );
}

interface ChipProps {
  label: string;
  count: number;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  color: string;
  active: boolean;
  onPress: () => void;
}

function Chip({ label, count, icon, color, active, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.chip,
        active && { backgroundColor: color, borderColor: color },
        pressed && styles.pressed,
      ]}
    >
      <MaterialCommunityIcons
        name={icon}
        size={15}
        color={active ? colors.background : color}
      />
      <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>{label}</Text>
      <View style={[styles.count, active && styles.countActive]}>
        <Text style={[styles.countLabel, active && styles.countLabelActive]}>{count}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 0,
  },
  content: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 9,
    borderRadius: radius.pill,
    backgroundColor: colors.overlay,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.8,
  },
  chipLabel: {
    color: colors.textSecondary,
    fontSize: fontSize.small,
    fontWeight: "600",
  },
  chipLabelActive: {
    color: colors.background,
    fontWeight: "700",
  },
  count: {
    minWidth: 20,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: radius.pill,
    backgroundColor: "rgba(148, 163, 184, 0.18)",
    alignItems: "center",
  },
  countActive: {
    backgroundColor: "rgba(7, 17, 31, 0.22)",
  },
  countLabel: {
    color: colors.textMuted,
    fontSize: fontSize.caption,
    fontWeight: "700",
  },
  countLabelActive: {
    color: colors.background,
  },
});
