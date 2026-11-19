import React from "react";
import { StyleSheet, View } from "react-native";
import { Marker } from "react-native-maps";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { categoryById } from "../data/pois";
import { colors } from "../theme/theme";
import type { Poi } from "../types/poi";

interface Props {
  poi: Poi;
  selected: boolean;
  onPress: () => void;
}

export function PoiMarker({ poi, selected, onPress }: Props) {
  const category = categoryById[poi.category];

  return (
    <Marker
      coordinate={{ latitude: poi.latitude, longitude: poi.longitude }}
      onPress={onPress}
      anchor={{ x: 0.5, y: 0.5 }}
      tracksViewChanges
      zIndex={selected ? 10 : 1}
    >
      <View
        style={[
          styles.pin,
          {
            backgroundColor: category.color,
            borderColor: selected ? colors.white : "rgba(255, 255, 255, 0.35)",
            transform: [{ scale: selected ? 1.25 : 1 }],
          },
        ]}
      >
        <MaterialCommunityIcons name={category.icon} size={16} color={colors.background} />
      </View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  pin: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
});
