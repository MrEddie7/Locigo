import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, styles, FONT_SIZE } from "../theme/styles";

interface Props {
  title: string;
  subtitle: string;
  icon?: string;
}

export function EmptyState({ title, subtitle, icon }: Props) {
  return (
    <View style={styles.centered}>
      {icon && <Text style={styles.textCaption}>{icon}</Text>}
      <Text style={[styles.textCaption, styles.textSecondary]}>{title}</Text>
      <Text style={[styles.textCaption, styles.textTertiary]}>{subtitle}</Text>
    </View>
  );
}
