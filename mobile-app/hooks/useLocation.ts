import { useState, useCallback, useEffect } from "react";
import * as Location from "expo-location";
import { Linking, Platform, AppState } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

export function useLocation() {
  const [permissionStatus, setPermissionStatus] = useState<
    "granted" | "denied" | "undetermined" | null
  >(null);
  const [servicesEnabled, setServicesEnabled] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  const openAppSettings = useCallback(() => {
    if (Platform.OS === "ios") {
      Linking.openURL("app-settings:");
    } else {
      Linking.openSettings();
    }
  }, []);

  const checkStatus = useCallback(async () => {
    try {
      setLoading(true);

      const { status } = await Location.getForegroundPermissionsAsync();
      const enabled = await Location.hasServicesEnabledAsync();

      console.log("🔍 Location status check:", { status, enabled });

      setPermissionStatus(status);
      setServicesEnabled(enabled);
      setLoading(false);

      return { status, enabled };
    } catch (error) {
      console.error("❌ Error checking location status:", error);
      setLoading(false);
      return { status: "denied", enabled: false };
    }
  }, []);

  const requestPermission = useCallback(async () => {
    try {
      setLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      const enabled = await Location.hasServicesEnabledAsync();

      console.log("📱 Permission requested:", { status, enabled });

      setPermissionStatus(status);
      setServicesEnabled(enabled);
      setLoading(false);
      return status;
    } catch (error) {
      console.error("❌ Error requesting permission:", error);
      setLoading(false);
      return "denied";
    }
  }, []);

  // Initial check on mount
  useEffect(() => {
    checkStatus();
  }, []);

  // Use focus effect to re-check status whenever the screen comes into focus
  useFocusEffect(
    useCallback(() => {
      checkStatus();
    }, [checkStatus])
  );

  // Re-check permission when the app returns to the foreground (e.g., after opening Settings)
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      console.log("📱 AppState changed to:", state);
      if (state === "active") {
        // Small delay to ensure the system has updated permissions/services
        setTimeout(() => {
          checkStatus();
        }, 500);
      }
    });

    return () => {
      subscription.remove();
    };
  }, [checkStatus]);

  return {
    permissionStatus,
    servicesEnabled,
    loading,
    openAppSettings,
    checkStatus,
    requestPermission,
  };
}
