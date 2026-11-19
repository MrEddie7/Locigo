import { useEffect, useRef, useState } from "react";
import * as Notifications from "expo-notifications";
import { PROXIMITY_RADIUS_METERS } from "../data/pois";
import { ensureNotificationPermission, notifyNearbyPoi } from "../services/notifications";
import type { Coordinates, Poi } from "../types/poi";
import { haversineDistance } from "../utils/geo";

const NOTIFICATION_COOLDOWN_MS = 10 * 60 * 1000;

export interface ProximityNotifications {
  notificationsEnabled: boolean;
  lastNotification: Poi | null;
}

export function useProximityNotifications(
  pois: Poi[],
  coords: Coordinates | null,
): ProximityNotifications {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [lastNotification, setLastNotification] = useState<Poi | null>(null);

  const insideRef = useRef<Set<string>>(new Set());
  const notifiedAtRef = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    let active = true;

    ensureNotificationPermission()
      .then((granted) => {
        if (active) setNotificationsEnabled(granted);
      })
      .catch(() => {
        if (active) setNotificationsEnabled(false);
      });

    const subscription = Notifications.addNotificationReceivedListener((notification) => {
      const poiId = notification.request.content.data?.poiId;
      if (typeof poiId !== "string") return;
      const poi = pois.find((item) => item.id === poiId) ?? null;
      if (poi) setLastNotification(poi);
    });

    return () => {
      active = false;
      subscription.remove();
    };
  }, [pois]);

  useEffect(() => {
    if (!coords) return;

    const now = Date.now();
    const insideNow = new Set<string>();
    const newlyInside: Poi[] = [];

    for (const poi of pois) {
      const distance = haversineDistance(coords, poi);
      if (distance > PROXIMITY_RADIUS_METERS) continue;

      insideNow.add(poi.id);

      if (!insideRef.current.has(poi.id)) {
        const notifiedAt = notifiedAtRef.current.get(poi.id) ?? 0;
        if (now - notifiedAt > NOTIFICATION_COOLDOWN_MS) {
          newlyInside.push(poi);
        }
      }
    }

    insideRef.current = insideNow;

    if (!notificationsEnabled || newlyInside.length === 0) return;

    newlyInside.sort(
      (a, b) => haversineDistance(coords, a) - haversineDistance(coords, b),
    );

    const target = newlyInside[0];
    notifiedAtRef.current.set(target.id, now);
    setLastNotification(target);
    notifyNearbyPoi(target).catch(() => undefined);
  }, [coords, notificationsEnabled, pois]);

  return { notificationsEnabled, lastNotification };
}
