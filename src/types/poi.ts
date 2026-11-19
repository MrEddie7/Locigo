import type { ComponentProps } from "react";
import type { ImageSourcePropType } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

export type PoiCategoryId = "museum" | "park" | "monument";

export interface PoiCategory {
  id: PoiCategoryId;
  label: string;
  pluralLabel: string;
  color: string;
  icon: IconName;
}

export interface Poi {
  id: string;
  name: string;
  category: PoiCategoryId;
  shortDescription: string;
  description: string;
  funFact: string;
  address: string;
  latitude: number;
  longitude: number;
  image: ImageSourcePropType;
  year: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface PoiWithDistance {
  poi: Poi;
  distance: number;
}
