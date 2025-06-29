import React, { useEffect, useState } from "react";
import { Alert } from "react-native";
import { useLocation } from "../hooks/useLocation";

interface LocationGateProps {
  children: React.ReactNode;
}

export default function LocationGate({ children }: LocationGateProps) {
  const {
    permissionStatus,
    servicesEnabled,
    loading,
    requestPermission,
    openAppSettings,
  } = useLocation();

  const [alertShown, setAlertShown] = useState(false);

  // Fire OS permission sheet automatically on first launch
  useEffect(() => {
    if (!loading && permissionStatus === "undetermined") {
      requestPermission();
    }
  }, [loading, permissionStatus, requestPermission]);

  // Show alert when location is needed
  useEffect(() => {
    const needPermission = permissionStatus === "denied";
    const needServices =
      permissionStatus === "granted" && servicesEnabled === false;

    if (!loading && (needPermission || needServices) && !alertShown) {
      setAlertShown(true);

      const title = needPermission
        ? "Enable Location"
        : "Turn On Location Services";
      const message = needPermission
        ? "Location access is required. Please enable it in Settings."
        : "Location services are disabled. Please turn them on in Settings.";

      Alert.alert(
        title,
        message,
        [
          {
            text: "Open Settings",
            onPress: () => {
              openAppSettings();
            },
          },
        ],
        { cancelable: false }
      );
    }

    // Reset alert flag when location is properly enabled
    if (
      !loading &&
      permissionStatus === "granted" &&
      servicesEnabled === true &&
      alertShown
    ) {
      setAlertShown(false);
    }
  }, [loading, permissionStatus, servicesEnabled]);

  return <>{children}</>;
}
