import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from "react-native";
import { colors, styles, FONT_SIZE } from "../theme/styles";
import { FashionItem, resolveImagem } from "../data/fashion";
import { useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useAuthViewModel } from "../navigation/AuthViewModel";

type NavigationProp = NativeStackNavigationProp<any, "Detail">;

export function DetailScreen() {
  const { state, getItemById } = useAuthViewModel();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute();
  const { itemId } = route.params as { itemId: string };

  const item = getItemById(itemId);
  const handleBack = () => {
    navigation.goBack();
  };

  const origem = item?.origem || "Desconhecida";
  const elegancia = item?.elegancia || 0;
  const popularidade = item?.popularidade || 0;

  return (
    <ScrollView style={styles.flex1} contentContainerStyle={{ padding: styles.spacing.md }}>
      <Image
        source={{ uri: resolveImagem(item || {}) || "https://via.placeholder.com/300x200?text=Imagem+Baixada" }}
        style={[styles.imageCover, { height: 260 }]}
        resizeMode="cover"
      />

      <View style={[styles.card, { padding: styles.spacing.lg }]}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Text style={[styles.textHeading, { fontSize: FONT_SIZE.title }]}>
            {item?.nome || "Peca não encontrada"}
          </Text>
          <TouchableOpacity onPress={handleBack}>
            <Text style={[styles.textCaption, { color: colors.primary }]}>← Voltar</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.textCaption, styles.textSecondary]}>
          {item?.anoInicio} - {item?.anoFim || ""} · {item?.decada || ""}
        </Text>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: styles.spacing.sm, marginTop: styles.spacing.md }}>
          <View style={[styles.card, { padding: styles.spacing.sm, backgroundColor: colors.surfaceLight }]}>
            <Text style={[styles.textCaption, styles.textPrimary]}>🏷️ Categoria</Text>
            <Text style={[styles.textCaption, styles.textPrimary]}>{item?.categoria || "—"}</Text>
          </View>
          <View style={[styles.card, { padding: styles.spacing.sm, backgroundColor: colors.surfaceLight }]}>
            <Text style={[styles.textCaption, styles.textPrimary]}>📍 Origem</Text>
            <Text style={[styles.textCaption, styles.textPrimary]}>{origem}</Text>
          </View>
          <View style={[styles.card, { padding: styles.spacing.sm, backgroundColor: colors.surfaceLight }]}>
            <Text style={[styles.textCaption, styles.textPrimary]}>⭐ Elegança</Text>
            <Text style={[styles.textCaption, styles.textPrimary]}>
              {Array.from({ length: elegancia }, () => "★").join("")}
              {Array.from({ length: 5 - elegancia }, () => "☆").join("")}
            </Text>
          </View>
          <View style={[styles.card, { padding: styles.spacing.sm, backgroundColor: colors.surfaceLight }]}>
            <Text style={[styles.textCaption, styles.textPrimary]}>🔥 Popularidade</Text>
            <Text style={[styles.textCaption, styles.textPrimary]}>{popularidade}%</Text>
          </View>
        </View>
      </View>

      <View style={[styles.card, { padding: styles.spacing.lg }]}>
        <Text style={[styles.textCaption, styles.textPrimary]}>📝 Descrição</Text>
        <Text style={[styles.textBody, styles.textSecondary]}>{item?.descricao || "—"}</Text>
      </View>

      <View style={[styles.card, { padding: styles.spacing.lg }]}>
        <Text style={[styles.textCaption, styles.textPrimary]}>🔍 Detalhes Históricos</Text>
        <Text style={[styles.textBody, styles.textSecondary]}>{item?.detalhes || "—"}</Text>
      </View>

      <View style={{ padding: styles.spacing.md }}>
        <Text style={[styles.textCaption, styles.textSecondary]}>
          Compartilhar peça
        </Text>
      </View>
    </ScrollView>
  );
}
