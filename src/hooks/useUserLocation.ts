import { useCallback, useEffect, useRef, useState } from "react";
import * as Location from "expo-location";
import type { Coordinates } from "../types/poi";

export type LocationPermissionState = "unknown" | "granted" | "denied";

export interface UserLocation {
  coords: Coordinates | null;
  permission: LocationPermissionState;
  error: string | null;
  isRequesting: boolean;
  requestPermission: () => Promise<void>;
}

export function useUserLocation(): UserLocation {
  const [coords, setCoords] = useState<Coordinates | null>(null);
  const [permission, setPermission] = useState<LocationPermissionState>("unknown");
  const [error, setError] = useState<string | null>(null);
  const [isRequesting, setIsRequesting] = useState(false);

  const subscriptionRef = useRef<Location.LocationSubscription | null>(null);
  const requestingRef = useRef(false);

  const startWatching = useCallback(async () => {
    subscriptionRef.current?.remove();

    subscriptionRef.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.Balanced,
        distanceInterval: 20,
        timeInterval: 10_000,
      },
      (location) => {
        setCoords({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
        setError(null);
      },
    );
  }, []);

  const requestPermission = useCallback(async () => {
    if (requestingRef.current) return;
    requestingRef.current = true;
    setIsRequesting(true);

    try {
      const servicesEnabled = await Location.hasServicesEnabledAsync();
      if (!servicesEnabled) {
        setError("Ative a localização do dispositivo para usar o guia.");
        setPermission("denied");
        return;
      }

      const result = await Location.requestForegroundPermissionsAsync();
      if (result.status !== "granted") {
        setPermission("denied");
        setError("Permissão de localização negada. Ative-a nas configurações do aparelho.");
        return;
      }

      setPermission("granted");
      setError(null);

      const lastKnown = await Location.getLastKnownPositionAsync({
        maxAge: 60_000,
        requiredAccuracy: 150,
      });
      if (lastKnown) {
        setCoords({
          latitude: lastKnown.coords.latitude,
          longitude: lastKnown.coords.longitude,
        });
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setCoords({
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
      });

      await startWatching();
    } catch {
      setError("Não foi possível obter sua localização agora. Tente novamente.");
    } finally {
      requestingRef.current = false;
      setIsRequesting(false);
    }
  }, [startWatching]);

  useEffect(() => {
    requestPermission();

    return () => {
      subscriptionRef.current?.remove();
      subscriptionRef.current = null;
    };
  }, [requestPermission]);

  return { coords, permission, error, isRequesting, requestPermission };
}
