import { Stack } from "expo-router";
import { SafeAreaView } from "react-native";
import React from "react";
import "react-native-reanimated";
import "../global.css";
import { PortalHost } from "@rn-primitives/portal";
import LocationGate from "@/components/LocationGate";

export default function RootLayout() {
  return (
    <>
      <LocationGate>
        <SafeAreaView className="flex-1 bg-white">
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="+not-found" />
          </Stack>
        </SafeAreaView>
      </LocationGate>
      <PortalHost />
    </>
  );
}
