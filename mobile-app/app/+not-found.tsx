import { View, Text, SafeAreaView } from "react-native";
import { Link, Stack } from "expo-router";
import { Button } from "~/components/ui/button";
import React from "react";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Page Not Found" }} />
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 items-center justify-center p-8 gap-y-4">
          <Text className="text-9xl font-bold text-[#D2042D] animate-bounce">
            404
          </Text>
          <View className="items-center">
            <Text className="text-3xl font-bold tracking-tighter">
              Oops! Page not found.
            </Text>
            <Text className="text-base text-gray-500 mt-2 text-center">
              The page you are looking for does not exist or has been moved.
            </Text>
          </View>
          <Link href="/" asChild>
            <Button className="bg-[#D2042D] rounded-full py-3 mt-4">
              <Text className="font-semibold text-xl text-white">
                Go to Homepage
              </Text>
            </Button>
          </Link>
        </View>
      </SafeAreaView>
    </>
  );
}
