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
    granted,
    canAskAgain,
    requestPermission,
    openAppSettings,
  } = useLocation();

  const [alertShown, setAlertShown] = useState(false);
  const [userRejected, setUserRejected] = useState(false);

  // TESTING: Configurable delay - set to 0 for production, 2000 for development
  const ALERT_DELAY = 2000; // Change to 0 for production

  // Auto-request permission on first launch
  useEffect(() => {
    if (!loading && permissionStatus === "undetermined") {
      requestPermission();
    }
  }, [loading, permissionStatus, requestPermission]);

  // Show alert when location access is needed
  useEffect(() => {
    const needPermission = !granted;
    const needServices = granted && servicesEnabled === false;

    if (
      !loading &&
      (needPermission || needServices) &&
      !alertShown &&
      !userRejected
    ) {
      // Add delay before showing alert
      const timer = setTimeout(() => {
        setAlertShown(true);

        if (needPermission) {
          Alert.alert(
            "Location Permission Required",
            "Location is needed to get nearby locations.",
            [
              {
                text: "Open Settings",
                onPress: () => {
                  setAlertShown(false);
                  openAppSettings();
                },
              },
              {
                text: "No",
                onPress: () => {
                  setAlertShown(false);
                  setUserRejected(true);
                  // Allow alert to show again after a delay
                  setTimeout(() => {
                    setUserRejected(false);
                  }, ALERT_DELAY);
                },
                style: "cancel",
              },
            ],
            { cancelable: false }
          );
        } else if (needServices) {
          Alert.alert(
            "Location Services Disabled",
            "Location is needed to get nearby locations. Please enable Location Services in your device settings.",
            [
              {
                text: "Open Settings",
                onPress: () => {
                  setAlertShown(false);
                  openAppSettings();
                },
              },
              {
                text: "No",
                onPress: () => {
                  setAlertShown(false);
                  setUserRejected(true);
                  // Allow alert to show again after a delay
                  setTimeout(() => {
                    setUserRejected(false);
                  }, ALERT_DELAY);
                },
                style: "cancel",
              },
            ],
            { cancelable: false }
          );
        }
      }, ALERT_DELAY);

      // Cleanup timer if component unmounts or dependencies change
      return () => clearTimeout(timer);
    }

    // Reset alert flag when location is properly enabled
    if (!loading && granted && servicesEnabled === true && alertShown) {
      setAlertShown(false);
      setUserRejected(false);
    }
  }, [
    loading,
    granted,
    servicesEnabled,
    canAskAgain,
    alertShown,
    userRejected,
    requestPermission,
    openAppSettings,
  ]);

  return <>{children}</>;
}
