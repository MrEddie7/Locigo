import React from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { categoryById } from "../data/pois";
import { formatDistance } from "../utils/geo";
import { colors, fontSize, radius, spacing } from "../theme/theme";
import type { LocationPermissionState } from "../hooks/useUserLocation";
import type { Poi, PoiWithDistance } from "../types/poi";

interface Props {
  nearest: PoiWithDistance | null;
  permission: LocationPermissionState;
  error: string | null;
  isRequesting: boolean;
  notificationsEnabled: boolean;
  onPressPoi: (poi: Poi) => void;
  onOpenPoi: (poi: Poi) => void;
  onRequestLocation: () => void;
}

export function NearestPoiWidget({
  nearest,
  permission,
  error,
  isRequesting,
  notificationsEnabled,
  onPressPoi,
  onOpenPoi,
  onRequestLocation,
}: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.liveDot} />
          <Text style={styles.headerLabel}>WIDGET · MAIS PRÓXIMO DE VOCÊ</Text>
        </View>
        <MaterialCommunityIcons
          name={notificationsEnabled ? "bell-ring-outline" : "bell-off-outline"}
          size={16}
          color={notificationsEnabled ? colors.primary : colors.textMuted}
        />
      </View>

      {nearest ? (
        <Pressable
          onPress={() => onPressPoi(nearest.poi)}
          style={({ pressed }) => [styles.body, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={`Ver ${nearest.poi.name} no mapa`}
        >
          <Image source={nearest.poi.image} style={styles.image} />

          <View style={styles.info}>
            <Text style={styles.name} numberOfLines={2}>
              {nearest.poi.name}
            </Text>
            <View style={styles.metaRow}>
              <MaterialCommunityIcons
                name={categoryById[nearest.poi.category].icon}
                size={13}
                color={categoryById[nearest.poi.category].color}
              />
              <Text style={styles.metaText}>
                {categoryById[nearest.poi.category].label} · {formatDistance(nearest.distance)}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() => onOpenPoi(nearest.poi)}
            hitSlop={10}
            style={({ pressed }) => [styles.detailsButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={`Abrir detalhes de ${nearest.poi.name}`}
          >
            <MaterialCommunityIcons name="arrow-right" size={19} color={colors.background} />
          </Pressable>
        </Pressable>
      ) : (
        <View style={styles.emptyBody}>
          <View style={styles.emptyIcon}>
            <MaterialCommunityIcons
              name="map-marker-radius-outline"
              size={24}
              color={colors.primary}
            />
          </View>

          <View style={styles.emptyInfo}>
            <Text style={styles.emptyTitle}>
              {permission === "denied"
                ? "Localização desativada"
                : "Descubra o que está por perto"}
            </Text>
            <Text style={styles.emptyText} numberOfLines={2}>
              {error ?? "Ative o GPS para ver a foto e o nome do ponto mais próximo."}
            </Text>
          </View>

          <Pressable
            onPress={onRequestLocation}
            disabled={isRequesting}
            style={({ pressed }) => [styles.locationButton, pressed && styles.pressed]}
            accessibilityRole="button"
          >
            {isRequesting ? (
              <ActivityIndicator size="small" color={colors.background} />
            ) : (
              <MaterialCommunityIcons name="crosshairs-gps" size={18} color={colors.background} />
            )}
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.overlay,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    shadowColor: "#000000",
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.secondary,
  },
  headerLabel: {
    color: colors.textMuted,
    fontSize: fontSize.caption,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  body: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  pressed: {
    opacity: 0.82,
  },
  image: {
    width: 64,
    height: 72,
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
    gap: 5,
  },
  metaText: {
    color: colors.textMuted,
    fontSize: fontSize.small,
  },
  detailsButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyBody: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  emptyIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "rgba(34, 211, 238, 0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyInfo: {
    flex: 1,
    gap: 3,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: fontSize.body,
    fontWeight: "700",
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: fontSize.small,
    lineHeight: 17,
  },
  locationButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
