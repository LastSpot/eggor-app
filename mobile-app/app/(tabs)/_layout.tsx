import { Tabs, Redirect } from "expo-router";
import React from "react";
import useAuth from "@/hooks/useAuth";
import { View, Text, SafeAreaView } from "react-native";
import {
  FontAwesome,
  Ionicons,
  Octicons,
  MaterialIcons,
} from "@expo/vector-icons";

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
    return <Redirect href="/" />;
  }

  // Authenticated – render the real app stack
  return (
    <SafeAreaView className="flex-1 bg-white">
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "blue",
          headerShown: false,
          tabBarStyle: {
            borderTopWidth: 0.2,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            height: 70,
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <FontAwesome size={28} name="home" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: "Search",
            tabBarIcon: ({ color }) => (
              <FontAwesome size={28} name="search" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="check-in"
          options={{
            title: "",
            tabBarIcon: () => (
              <View className="w-16 h-16 items-center justify-center bg-blue-500 rounded-full absolute -top-8 border-4 border-white">
                <MaterialIcons size={28} name="my-location" color="white" />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="wallet"
          options={{
            title: "Wallet",
            tabBarIcon: ({ color }) => (
              <Ionicons size={28} name="wallet-outline" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="account"
          options={{
            title: "Account",
            tabBarIcon: ({ color }) => (
              <Octicons size={28} name="person" color={color} />
            ),
          }}
        />
        {/* For hidden routes in the tab router */}
        <Tabs.Screen
          name="(hidden)/settings"
          options={{
            title: "Settings",
            href: null,
          }}
        />
        <Tabs.Screen
          name="(hidden)/notification"
          options={{
            title: "Notification",
            href: null,
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}
