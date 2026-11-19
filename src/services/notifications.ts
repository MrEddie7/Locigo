import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import type { Poi } from "../types/poi";

const CHANNEL_ID = "pontos-proximos";

export function configureNotifications(): void {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function ensureNotificationPermission(): Promise<boolean> {
  if (Platform.OS === "web") return false;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: "Pontos turísticos próximos",
      description: "Curiosidades disparadas quando você se aproxima de um ponto turístico.",
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 150, 250],
      lightColor: "#22D3EE",
    });
  }

  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;

  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

export async function notifyNearbyPoi(poi: Poi): Promise<void> {
  if (Platform.OS === "web") return;

  await Notifications.scheduleNotificationAsync({
    content: {
      title: `Você está perto de ${poi.name}`,
      body: poi.funFact,
      data: { poiId: poi.id },
      sound: true,
    },
    trigger: null,
  });
}
