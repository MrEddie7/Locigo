import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors, styles, FONT_SIZE } from "../theme/styles";
import { FashionItem } from "../types/fashion";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StackNavigationProp } from "@react-navigation/stack";
import { FashionCategory } from "../types/fashion";

type NavigationProp = NativeStackNavigationProp<any, "Detail">;

interface Props {
  item: FashionItem;
}

const categoryIcons: Record<FashionCategory, string> = {
  Roupas: "👗",
  Armaduras: "🛡️",
  AcessóriosCivis: "⌚",
  AcessóriosMilitares: "✈️",
};

export function FashionCard({ item }: Props) {
  const navigation = useNavigation<NavigationProp>();

  const handlePress = () => {
    navigation.navigate("Detail", { itemId: item.id });
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <View style={styles.cardContent}>
        <View style={styles.rowSpace}>
          <View style={[styles.imageThumb, { backgroundColor: colors.surfaceLight }]}>
            <Text style={[styles.textCaption, styles.centered.textCenter]}>
              {categoryIcons[item.categoria]}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.textTitle, styles.textPrimary]}>{item.nome}</Text>
            <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}>
              <View
                style={{
                  backgroundColor: colors.primary,
                  paddingHorizontal: 6,
                  paddingVertical: 2,
                  borderRadius: styles.borderRadius.sm,
                }}
              >
                <Text style={[styles.textCaption, { color: colors.text }]}>
                  {item.categoria}
                </Text>
              </View>
              <Text style={[styles.textCaption, styles.textTertiary]}>
                {item.anoInicio} - {item.anoFim}
              </Text>
            </View>
            <Text style={[styles.textBody, styles.textSecondary]} numberOfLines={2}>
              {item.descricao}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
