import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors, styles, FONT_SIZE } from "../theme/styles";

interface Props {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function DecadeChip({ label, selected, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected ? styles.chipSelected : styles.chipUnselected, styles.chipContainer]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.chipLabel, selected ? styles.textPrimary : styles.textSecondary]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}
