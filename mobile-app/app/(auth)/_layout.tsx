import { Stack } from "expo-router";
import useAuth from "@/hooks/useAuth";
import { View, Text, SafeAreaView } from "react-native";

export default function AuthLayout() {
  const { initializing } = useAuth();

  if (initializing) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1">
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="forgot-password" />
      </Stack>
    </SafeAreaView>
  );
}
