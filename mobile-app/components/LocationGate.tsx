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

  // TESTING: 2-second delay (remove this line for production)
  const ALERT_DELAY = 0;

  const PERMISSION_DELAY_MS = 1000; // 1-second delay before requesting permission

  // Auto-request permission on first launch with delay
  useEffect(() => {
    if (!loading && permissionStatus === "undetermined") {
      const timer = setTimeout(() => {
        requestPermission();
      }, PERMISSION_DELAY_MS);

      return () => clearTimeout(timer);
    }
  }, [loading, permissionStatus, requestPermission]);

  // Show alert when location access is needed
  useEffect(() => {
    const needPermission = !granted;
    const needServices = granted && servicesEnabled === false;

    if (!loading && (needPermission || needServices) && !alertShown) {
      // TESTING: Add delay before showing alert (remove setTimeout for production)
      const timer = setTimeout(() => {
        setAlertShown(true);

        if (needPermission) {
          Alert.alert(
            "Location Permission Required",
            "This app needs location access to find nearby restaurants and offers.",
            [
              ...(canAskAgain
                ? [
                    {
                      text: "Grant Permission",
                      onPress: () => {
                        setAlertShown(false);
                        setTimeout(() => {
                          requestPermission();
                        }, PERMISSION_DELAY_MS);
                      },
                    },
                  ]
                : [
                    {
                      text: "Open Settings",
                      onPress: () => {
                        setAlertShown(false);
                        openAppSettings();
                      },
                    },
                  ]),
              {
                text: "Skip",
                onPress: () => setAlertShown(false),
                style: "cancel",
              },
            ],
            { cancelable: true }
          );
        } else if (needServices) {
          Alert.alert(
            "Location Services Disabled",
            "Please enable Location Services in your device settings to continue.",
            [
              {
                text: "Open Settings",
                onPress: () => {
                  setAlertShown(false);
                  openAppSettings();
                },
              },
              {
                text: "Skip",
                onPress: () => setAlertShown(false),
                style: "cancel",
              },
            ],
            { cancelable: true }
          );
        }
      }, ALERT_DELAY);

      // Cleanup timer if component unmounts or dependencies change
      return () => clearTimeout(timer);
    }

    // Reset alert flag when location is properly enabled
    if (!loading && granted && servicesEnabled === true && alertShown) {
      setAlertShown(false);
    }
  }, [
    loading,
    granted,
    servicesEnabled,
    canAskAgain,
    alertShown,
    requestPermission,
    openAppSettings,
  ]);

  return <>{children}</>;
}
