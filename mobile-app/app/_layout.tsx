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
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }
  
  return (
    <Stack>
      {user ? (
        <Stack.Screen name="(app)" options={{ headerShown: false }} />
      ) : (
        <>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        </>
      )}
      <Stack.Screen name="+not-found" options={{ headerShown: false }} />
    </Stack>
  )
}
