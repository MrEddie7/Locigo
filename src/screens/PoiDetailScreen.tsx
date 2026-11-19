import React, { useCallback } from "react";
import {
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { categoryById, poiById } from "../data/pois";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { colors, fontSize, radius, spacing } from "../theme/theme";
import { googleMapsDirectionsUrl } from "../utils/geo";

type Props = NativeStackScreenProps<RootStackParamList, "PoiDetail">;

export function PoiDetailScreen({ route, navigation }: Props) {
  const insets = useSafeAreaInsets();
  const poi = poiById[route.params.poiId];

  const openRoute = useCallback(async () => {
    if (!poi) return;
    const url = googleMapsDirectionsUrl(poi.latitude, poi.longitude);
    const supported = await Linking.canOpenURL(url);

    if (!supported) {
      Alert.alert("Rota indisponível", "Não foi possível abrir o aplicativo de mapas.");
      return;
    }

    await Linking.openURL(url);
  }, [poi]);

  const sharePoi = useCallback(async () => {
    if (!poi) return;

    await Share.share({
      message: [
        `${poi.name}`,
        poi.shortDescription,
        `Curiosidade: ${poi.funFact}`,
        `Endereço: ${poi.address}`,
        googleMapsDirectionsUrl(poi.latitude, poi.longitude),
      ].join("\n\n"),
      title: poi.name,
    });
  }, [poi]);

  if (!poi) {
    return (
      <View style={styles.missing}>
        <MaterialCommunityIcons name="map-marker-off" size={40} color={colors.textMuted} />
        <Text style={styles.missingTitle}>Ponto não encontrado</Text>
        <Pressable onPress={() => navigation.goBack()} style={styles.missingButton}>
          <Text style={styles.missingButtonText}>Voltar ao mapa</Text>
        </Pressable>
      </View>
    );
  }

  const category = categoryById[poi.category];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xxl }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <Image source={poi.image} style={styles.heroImage} />
        <View style={styles.heroFade} />

        <View style={styles.heroTop}>
          <View style={[styles.categoryBadge, { borderColor: category.color }]}>
            <MaterialCommunityIcons name={category.icon} size={14} color={category.color} />
            <Text style={[styles.categoryLabel, { color: category.color }]}>
              {category.label}
            </Text>
          </View>
          <View style={styles.yearBadge}>
            <MaterialCommunityIcons name="calendar-clock" size={14} color={colors.text} />
            <Text style={styles.yearLabel}>{poi.year}</Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.name}>{poi.name}</Text>

        <View style={styles.addressRow}>
          <MaterialCommunityIcons name="map-marker-outline" size={16} color={colors.textMuted} />
          <Text style={styles.address}>{poi.address}</Text>
        </View>

        <Text style={styles.description}>{poi.description}</Text>

        <View style={styles.funFactCard}>
          <View style={styles.funFactHeader}>
            <View style={styles.funFactIcon}>
              <MaterialCommunityIcons name="lightbulb-on" size={18} color={colors.background} />
            </View>
            <Text style={styles.funFactTitle}>Curiosidade histórica</Text>
          </View>
          <Text style={styles.funFactText}>{poi.funFact}</Text>
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            onPress={openRoute}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
            accessibilityRole="button"
          >
            <MaterialCommunityIcons name="directions" size={20} color={colors.background} />
            <Text style={styles.primaryButtonText}>Abrir rota</Text>
          </Pressable>

          <Pressable
            onPress={sharePoi}
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
            accessibilityRole="button"
          >
            <MaterialCommunityIcons name="share-variant" size={20} color={colors.primary} />
            <Text style={styles.secondaryButtonText}>Compartilhar</Text>
          </Pressable>
        </View>

        <View style={styles.coordsRow}>
          <MaterialCommunityIcons name="crosshairs-gps" size={14} color={colors.textMuted} />
          <Text style={styles.coordsText}>
            {poi.latitude.toFixed(5)}, {poi.longitude.toFixed(5)}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    height: 260,
    backgroundColor: colors.card,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroFade: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(7, 17, 31, 0.25)",
  },
  heroTop: {
    position: "absolute",
    top: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.pill,
    borderWidth: 1,
    backgroundColor: "rgba(7, 17, 31, 0.72)",
  },
  categoryLabel: {
    fontSize: fontSize.caption,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  yearBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.pill,
    backgroundColor: "rgba(7, 17, 31, 0.72)",
  },
  yearLabel: {
    color: colors.text,
    fontSize: fontSize.caption,
    fontWeight: "700",
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  name: {
    color: colors.text,
    fontSize: fontSize.heading,
    fontWeight: "800",
    lineHeight: 32,
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
  },
  address: {
    flex: 1,
    color: colors.textMuted,
    fontSize: fontSize.small,
    lineHeight: 19,
  },
  description: {
    color: colors.textSecondary,
    fontSize: fontSize.body,
    lineHeight: 24,
  },
  funFactCard: {
    marginTop: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    gap: spacing.sm,
  },
  funFactHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  funFactIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  funFactTitle: {
    color: colors.primary,
    fontSize: fontSize.subtitle,
    fontWeight: "700",
  },
  funFactText: {
    color: colors.text,
    fontSize: fontSize.body,
    lineHeight: 23,
  },
  actionsRow: {
    marginTop: spacing.sm,
    flexDirection: "row",
    gap: spacing.sm,
  },
  primaryButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingVertical: 14,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  primaryButtonText: {
    color: colors.background,
    fontSize: fontSize.body,
    fontWeight: "700",
  },
  secondaryButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingVertical: 14,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.primaryDark,
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: fontSize.body,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.8,
  },
  coordsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: spacing.xs,
  },
  coordsText: {
    color: colors.textMuted,
    fontSize: fontSize.caption,
  },
  missing: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    backgroundColor: colors.background,
    padding: spacing.xl,
  },
  missingTitle: {
    color: colors.text,
    fontSize: fontSize.subtitle,
    fontWeight: "700",
  },
  missingButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  missingButtonText: {
    color: colors.background,
    fontSize: fontSize.body,
    fontWeight: "700",
  },
});
