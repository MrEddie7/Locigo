import { useEffect, useRef } from "react";
import { Accelerometer } from "expo-sensors";

const SHAKE_THRESHOLD_G = 2.1;
const SHAKE_COOLDOWN_MS = 1_500;
const UPDATE_INTERVAL_MS = 120;

export function useShakeToExplore(onShake: () => void, enabled = true): void {
  const callbackRef = useRef(onShake);
  const lastShakeRef = useRef(0);

  callbackRef.current = onShake;

  useEffect(() => {
    if (!enabled) return;

    let active = true;
    let subscription: { remove: () => void } | null = null;

    Accelerometer.isAvailableAsync()
      .then((available) => {
        if (!available || !active) return;

        Accelerometer.setUpdateInterval(UPDATE_INTERVAL_MS);
        subscription = Accelerometer.addListener(({ x, y, z }) => {
          const magnitude = Math.sqrt(x * x + y * y + z * z);
          const now = Date.now();

          if (
            magnitude > SHAKE_THRESHOLD_G &&
            now - lastShakeRef.current > SHAKE_COOLDOWN_MS
          ) {
            lastShakeRef.current = now;
            callbackRef.current();
          }
        });
      })
      .catch(() => undefined);

    return () => {
      active = false;
      subscription?.remove();
    };
  }, [enabled]);
}
