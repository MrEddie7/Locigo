import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors, styles, FONT_SIZE } from "../theme/styles";
import { FashionCategory } from "../types/fashion";

interface Props {
  label: string;
  category: FashionCategory;
  selected: boolean;
  onPress: () => void;
}

// Ícones nativos dos Material Design
const categoryIcons: Record<FashionCategory, string> = {
  Roupas: "👗",
  Armaduras: "🛡️",
  AcessóriosCivis: "⌚",
  AcessóriosMilitares: "✈️",
};

export function CategoryChip({ label, category, selected, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected ? styles.chipSelected : styles.chipUnselected, styles.chipContainer]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.chipLabel, selected ? styles.textPrimary : styles.textSecondary]}>
        {categoryIcons[category]} {label}
      </Text>
    </TouchableOpacity>
  );
}
