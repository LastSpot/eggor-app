import { useState, useCallback, useEffect } from "react";
import * as Location from "expo-location";
import { Linking, Platform } from "react-native";

export function useLocation() {
  const [foregroundPermission, requestForegroundPermission] =
    Location.useForegroundPermissions();
  const [servicesEnabled, setServicesEnabled] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  const openAppSettings = useCallback(() => {
    if (Platform.OS === "ios") {
      Linking.openURL("app-settings:");
    } else {
      Linking.openSettings();
    }
  }, []);

  const checkLocationServices = useCallback(async () => {
    try {
      const enabled = await Location.hasServicesEnabledAsync();
      setServicesEnabled(enabled);
      return enabled;
    } catch (error) {
      console.error("Error checking location services:", error);
      setServicesEnabled(false);
      return false;
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if (!foregroundPermission?.canAskAgain) {
      // If we can't ask again, try to refresh the permission state first
      const result = await requestForegroundPermission();
      if (!result.granted) {
        openAppSettings();
      }
      return result.status;
    }

    const result = await requestForegroundPermission();
    return result.status;
  }, [foregroundPermission, requestForegroundPermission, openAppSettings]);

  // Check location services on mount and when permission changes
  useEffect(() => {
    checkLocationServices().finally(() => setLoading(false));
  }, [checkLocationServices, foregroundPermission?.status]);

  return {
    permissionStatus: foregroundPermission?.status || null,
    servicesEnabled,
    loading,
    granted: foregroundPermission?.granted || false,
    canAskAgain: foregroundPermission?.canAskAgain || false,
    openAppSettings,
    requestPermission,
    checkLocationServices,
  };
}
