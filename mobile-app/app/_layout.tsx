import { Stack } from "expo-router";
import React from "react";
import "react-native-reanimated";
import "../global.css";
import { View, Text } from "react-native";
import useAuth from "@/hooks/useAuth";

export default function RootLayout() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
    {/* <Stack> */}
      {user ? (
        <Stack.Screen name="(app)" />
      ) : (
        <>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
        </>
      )}
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}
