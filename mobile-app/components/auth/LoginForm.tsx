import React, { useState } from "react";
import { View, Text, Alert, Pressable } from "react-native";
import { Link, useRouter } from "expo-router";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { signIn } from "@/services/auth";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin() {
    setLoading(true);
    try {
      await signIn(email, password);
      router.replace("/home");
    } catch (error) {
      Alert.alert(
        "Login failed",
        error instanceof Error ? error.message : "Login failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View className="flex-1 justify-center p-8 gap-y-4 bg-white">
      <View className="items-center">
        <Text className="text-4xl font-bold tracking-tighter">
          Log in to your account
        </Text>
        <Text className="text-base text-gray-500 mt-2">
          Welcome back! Please enter your details.
        </Text>
      </View>

      <View className="gap-y-4">
        <Input
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          className="bg-white border-2 border-gray-300 rounded-2xl text-black overflow-hidden"
        />
        <Input
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          autoComplete="password"
          secureTextEntry
          className="bg-white border-2 border-gray-300 rounded-2xl text-black overflow-hidden"
        />
      </View>

      <View className="mt-4 gap-y-4">
        <Button
          className="bg-[#F2CC24] rounded-full py-3"
          onPress={handleLogin}
          disabled={loading}
        >
          <Text className="font-semibold text-xl text-black">
            {loading ? "Logging in..." : "Log in"}
          </Text>
        </Button>

        <View className="flex-row justify-center mt-2">
          <Text className="text-gray-500">Don&apos;t have an account? </Text>
          <Link href="/register" asChild>
            <Pressable>
              <Text className="font-semibold text-yellow-500">Register</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </View>
  );
}
