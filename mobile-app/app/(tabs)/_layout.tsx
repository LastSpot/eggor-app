import { Tabs, Redirect } from "expo-router";
import React from "react";
import useAuth from "@/hooks/useAuth";
import { View, Text, SafeAreaView } from "react-native";
import {
  Ionicons,
  Octicons,
  MaterialIcons,
  EvilIcons,
} from "@expo/vector-icons";
import LocationGate from "@/components/LocationGate";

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
      <LocationGate>
        <Tabs
          screenOptions={{
            tabBarActiveTintColor: "#e11d48",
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
                <MaterialIcons size={28} name="home-filled" color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="location/index"
            options={{
              title: "Search",
              tabBarIcon: ({ color }) => (
                <EvilIcons size={30} name="search" color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="check-in"
            options={{
              title: "Check in",
              tabBarIcon: () => (
                <View className="w-16 h-16 items-center justify-center bg-[#e11d48] rounded-full absolute -top-8 border-4 border-white">
                  <EvilIcons size={28} name="location" color="white" />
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
          <Tabs.Screen
            name="(hidden)/payouts/index"
            options={{
              title: "Payouts",
              href: null,
            }}
          />
          <Tabs.Screen
            name="(hidden)/payouts/[payoutId]"
            options={{
              title: "Payout Details",
              href: null,
            }}
          />
          <Tabs.Screen
            name="location/[locationId]"
            options={{
              title: "Location Details",
              href: null,
            }}
          />
        </Tabs>
      </LocationGate>
    </SafeAreaView>
  );
}
