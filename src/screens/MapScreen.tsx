import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MapView, { Circle, Marker, type Region } from "react-native-maps";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Notifications from "expo-notifications";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { CategoryFilter } from "../components/CategoryFilter";
import { NearestPoiWidget } from "../components/NearestPoiWidget";
import { PoiInfoCard } from "../components/PoiInfoCard";
import { PoiMarker } from "../components/PoiMarker";
import { POIS, PROXIMITY_RADIUS_METERS, poiById } from "../data/pois";
import { useProximityNotifications } from "../hooks/useProximityNotifications";
import { useShakeToExplore } from "../hooks/useShakeToExplore";
import { useUserLocation } from "../hooks/useUserLocation";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { colors, fontSize, radius, spacing } from "../theme/theme";
import type { Poi, PoiCategoryId, PoiWithDistance } from "../types/poi";
import { formatDistance, haversineDistance } from "../utils/geo";

type Props = NativeStackScreenProps<RootStackParamList, "Map">;

const SAO_PAULO_REGION: Region = {
  latitude: -23.5505,
  longitude: -46.6333,
  latitudeDelta: 0.09,
  longitudeDelta: 0.09,
};

const FOCUSED_REGION_DELTA = 0.012;

const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#0B1626" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8FA3BF" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0B1626" }] },
  {
    featureType: "administrative",
    elementType: "geometry.stroke",
    stylers: [{ color: "#1E3350" }],
  },
  { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#0E1B2E" }] },
  { featureType: "poi", elementType: "geometry", stylers: [{ color: "#12253C" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#7C93B0" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1A2E49" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#0F1D30" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#9AB0C8" }] },
  { featureType: "transit", elementType: "geometry", stylers: [{ color: "#162A44" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#071A2E" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#4F7EA3" }] },
];

export function MapScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [category, setCategory] = useState<PoiCategoryId | null>(null);
  const [surprisePoi, setSurprisePoi] = useState<Poi | null>(null);
  const [notificationPoi, setNotificationPoi] = useState<Poi | null>(null);

  const { coords, permission, error, isRequesting, requestPermission } = useUserLocation();
  const { notificationsEnabled, lastNotification } = useProximityNotifications(POIS, coords);

  const filteredPois = useMemo(
    () => (category ? POIS.filter((poi) => poi.category === category) : POIS),
    [category],
  );

  const counts = useMemo(() => {
    const result: Record<PoiCategoryId, number> = { museum: 0, park: 0, monument: 0 };
    for (const poi of POIS) result[poi.category] += 1;
    return result;
  }, []);

  const nearest = useMemo<PoiWithDistance | null>(() => {
    if (!coords) return null;

    return POIS.reduce<PoiWithDistance | null>((best, poi) => {
      const distance = haversineDistance(coords, poi);
      if (!best || distance < best.distance) return { poi, distance };
      return best;
    }, null);
  }, [coords]);

  const distances = useMemo<Record<string, number>>(() => {
    if (!coords) return {};
    const result: Record<string, number> = {};
    for (const poi of POIS) result[poi.id] = haversineDistance(coords, poi);
    return result;
  }, [coords]);

  const selectedPoi = selectedId ? poiById[selectedId] ?? null : null;
  const selectedDistance = selectedId ? distances[selectedId] ?? null : null;

  const focusPoi = useCallback((poi: Poi) => {
    mapRef.current?.animateToRegion(
      {
        latitude: poi.latitude,
        longitude: poi.longitude,
        latitudeDelta: FOCUSED_REGION_DELTA,
        longitudeDelta: FOCUSED_REGION_DELTA,
      },
      700,
    );
  }, []);

  const selectPoi = useCallback(
    (poi: Poi) => {
      setSelectedId(poi.id);
      focusPoi(poi);
    },
    [focusPoi],
  );

  const openPoi = useCallback(
    (poi: Poi) => {
      navigation.navigate("PoiDetail", { poiId: poi.id });
    },
    [navigation],
  );

  const surprise = useCallback(() => {
    const pool = filteredPois.length > 0 ? filteredPois : POIS;
    const poi = pool[Math.floor(Math.random() * pool.length)];
    setSurprisePoi(poi);
    setSelectedId(poi.id);
    focusPoi(poi);
  }, [filteredPois, focusPoi]);

  useShakeToExplore(surprise);

  const centerOnUser = useCallback(() => {
    if (!coords) {
      requestPermission();
      return;
    }

    mapRef.current?.animateToRegion(
      {
        latitude: coords.latitude,
        longitude: coords.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      },
      600,
    );
  }, [coords, requestPermission]);

  useEffect(() => {
    if (!lastNotification) return;
    setNotificationPoi(lastNotification);
    const timeout = setTimeout(() => setNotificationPoi(null), 6_000);
    return () => clearTimeout(timeout);
  }, [lastNotification]);

  useEffect(() => {
    if (!surprisePoi) return;
    const timeout = setTimeout(() => setSurprisePoi(null), 4_000);
    return () => clearTimeout(timeout);
  }, [surprisePoi]);

  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener((response) => {
      const poiId = response.notification.request.content.data?.poiId;
      if (typeof poiId !== "string") return;
      const poi = poiById[poiId];
      if (poi) selectPoi(poi);
    });

    return () => subscription.remove();
  }, [selectPoi]);

  const bannerPoi = notificationPoi ?? surprisePoi;
  const bannerTitle = notificationPoi ? "Curiosidade enviada" : "Ponto surpresa";
  const bannerIcon = notificationPoi ? "bell-ring" : "dice-5";

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={SAO_PAULO_REGION}
        showsUserLocation={false}
        showsCompass={false}
        showsTraffic={false}
        showsPointsOfInterests={false}
        toolbarEnabled={false}
        moveOnMarkerPress={false}
        customMapStyle={darkMapStyle}
        onPress={() => setSelectedId(null)}
      >
        {coords ? (
          <>
            <Circle
              center={coords}
              radius={PROXIMITY_RADIUS_METERS}
              strokeColor="rgba(34, 211, 238, 0.55)"
              fillColor="rgba(34, 211, 238, 0.10)"
              strokeWidth={1}
            />
            <Marker coordinate={coords} anchor={{ x: 0.5, y: 0.5 }} zIndex={20} tracksViewChanges={false}>
              <View style={styles.userDot}>
                <View style={styles.userDotInner} />
              </View>
            </Marker>
          </>
        ) : null}

        {filteredPois.map((poi) => (
          <PoiMarker
            key={poi.id}
            poi={poi}
            selected={selectedId === poi.id}
            onPress={() => selectPoi(poi)}
          />
        ))}
      </MapView>

      <View
        style={[styles.topOverlay, { paddingTop: insets.top + spacing.sm }]}
        pointerEvents="box-none"
      >
        <NearestPoiWidget
          nearest={nearest}
          permission={permission}
          error={error}
          isRequesting={isRequesting}
          notificationsEnabled={notificationsEnabled}
          onPressPoi={selectPoi}
          onOpenPoi={openPoi}
          onRequestLocation={requestPermission}
        />

        <CategoryFilter selected={category} counts={counts} onSelect={setCategory} />
      </View>

      {bannerPoi ? (
        <Pressable
          onPress={() => openPoi(bannerPoi)}
          style={[styles.banner, { top: insets.top + 198 }]}
          accessibilityRole="button"
        >
          <View style={styles.bannerIcon}>
            <MaterialCommunityIcons name={bannerIcon} size={18} color={colors.background} />
          </View>
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>{bannerTitle}</Text>
            <Text style={styles.bannerName} numberOfLines={1}>
              {bannerPoi.name}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textMuted} />
        </Pressable>
      ) : null}

      <View style={[styles.fabColumn, { bottom: insets.bottom + (selectedPoi ? 250 : 150) }]}>
        <Pressable
          onPress={centerOnUser}
          style={({ pressed }) => [styles.fab, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Centralizar no meu local"
        >
          <MaterialCommunityIcons name="crosshairs-gps" size={22} color={colors.primary} />
        </Pressable>

        <Pressable
          onPress={surprise}
          style={({ pressed }) => [styles.fab, styles.fabAccent, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Escolher um ponto turístico aleatório"
        >
          <MaterialCommunityIcons name="dice-5" size={22} color={colors.background} />
        </Pressable>
      </View>

      {selectedPoi ? (
        <View style={[styles.bottomArea, { paddingBottom: insets.bottom + spacing.md }]}>
          <PoiInfoCard
            poi={selectedPoi}
            distance={selectedDistance}
            onClose={() => setSelectedId(null)}
            onOpen={() => openPoi(selectedPoi)}
          />
        </View>
      ) : (
        <View
          style={[styles.hint, { bottom: insets.bottom + spacing.md }]}
          pointerEvents="none"
        >
          <MaterialCommunityIcons name="gesture-tap" size={18} color={colors.primary} />
          <Text style={styles.hintText}>
            Toque em um marcador, use o dado ou agite o celular para explorar.
          </Text>
        </View>
      )}

      {Platform.OS === "android" && nearest ? (
        <View style={[styles.distancePill, { top: insets.top + 200 }]}>
          <MaterialCommunityIcons name="walk" size={14} color={colors.secondary} />
          <Text style={styles.distancePillText}>
            {formatDistance(nearest.distance)} do ponto mais próximo
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  userDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(34, 211, 238, 0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  userDotInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.white,
  },
  fabColumn: {
    position: "absolute",
    right: spacing.lg,
    gap: spacing.sm,
  },
  fab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.overlay,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  fabAccent: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  pressed: {
    opacity: 0.8,
  },
  bottomArea: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  hint: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.overlay,
    borderWidth: 1,
    borderColor: colors.border,
  },
  hintText: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: fontSize.small,
    lineHeight: 17,
  },
  banner: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.cardElevated,
    borderWidth: 1,
    borderColor: colors.primary,
    shadowColor: "#000000",
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  bannerIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  bannerText: {
    flex: 1,
    gap: 1,
  },
  bannerTitle: {
    color: colors.primary,
    fontSize: fontSize.caption,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  bannerName: {
    color: colors.text,
    fontSize: fontSize.small,
    fontWeight: "600",
  },
  distancePill: {
    position: "absolute",
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.overlay,
    borderWidth: 1,
    borderColor: colors.border,
  },
  distancePillText: {
    color: colors.textSecondary,
    fontSize: fontSize.caption,
    fontWeight: "600",
  },
});
