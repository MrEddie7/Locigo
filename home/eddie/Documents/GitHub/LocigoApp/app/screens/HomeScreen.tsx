import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from "react-native";
import { colors, styles, FONT_SIZE, SPACING } from "../theme/styles";
import { PECAS, resolveImagem } from "../data/fashion";

export function HomeScreen({ onExplore }: { onExplore: () => void }) {
  return (
    <ScrollView style={styles.flex1} contentContainerStyle={{ paddingBottom: SPACING.xl }}>
      {/* Cabeçalho */}
      <View style={[styles.card, { padding: SPACING.xl }]}>
        <Text style={[styles.textHeading, { fontSize: FONT_SIZE.display }]}>Locigo</Text>
        <Text style={[styles.textCaption, styles.textTertiary]}>
          A evolução da moda através das décadas
        </Text>
      </View>

      {/* Destaque das primeiras peças */}
      <Text style={[styles.textCaption, styles.textPrimary]}>
        🎭 Nasa te decadas
      </Text>

      <View style={{ padding: SPACING.md }}>
        {PECAS.slice(0, 6).map((item) => (
          <View
            key={item.id}
            style={[styles.card, { marginBottom: SPACING.sm }]}
          >
            <View style={styles.rowSpace}>
              <Image
                source={{ uri: resolveImagem(item) || "https://via.placeholder.com/300x200?text=Imagem+Baixada" }}
                style={[styles.imageThumb, styles.imageCover]}
                resizeMode="cover"
                defaultSource={{ uri: "https://via.placeholder.com/300x200?text=Imagem+Baixada" }}
              />
              <View style={{ flex: 1 }}>
                <Text style={[styles.textCaption, styles.textPrimary]}>
                  {item.nome}
                </Text>
                <Text style={[styles.textCaption, styles.textTertiary]}>
                  {item.decada} — {item.origem}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity style={[styles.buttonPrimary, styles.fullWidth]} onPress={onExplore}>
        <Text style={[styles.textCaption, { color: colors.text }]}>Explorar peças</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
