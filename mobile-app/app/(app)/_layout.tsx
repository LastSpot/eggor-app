import { Stack, Redirect } from "expo-router";
import React from "react";
import useAuth from "@/hooks/useAuth";
import { View, Text } from "react-native";

export default function ProtectedAppLayout() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text>Loading...</Text>
      </View>
    );
  }

  // Not signed-in → kick back to the intro / auth flow
  if (!user) {
    return <Redirect href="/" />; // or "/login"
  }

  // Authenticated – render the real app stack
  return <Stack screenOptions={{ headerShown: false }} />;
}
