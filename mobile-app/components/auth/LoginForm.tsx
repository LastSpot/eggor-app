import React, { useState } from "react";
import { View, Text, Alert, Pressable } from "react-native";
import { Link, useRouter } from "expo-router";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { signIn } from "@/services/auth";
import { Eye, EyeOff } from "lucide-react-native";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
        <Text className="text-4xl font-bold tracking-tighter text-[#E63946]">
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
        <View className="relative">
          <Input
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            autoComplete="password"
            secureTextEntry={!showPassword}
            className="bg-white border-2 border-gray-300 rounded-2xl text-black overflow-hidden relative"
          />
          <Pressable
            className="absolute right-4 top-1/2 -translate-y-1/2"
            onPress={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff size={24} color="#E63946" />
            ) : (
              <Eye size={24} color="#E63946" />
            )}
          </Pressable>
        </View>
      </View>

      <View className="mt-4 gap-y-4">
        <Button
          className="rounded-full py-3 bg-[#E63946]"
          onPress={handleLogin}
          disabled={loading}
        >
          <Text className="font-semibold text-xl text-white">
            {loading ? "Logging in..." : "Log in"}
          </Text>
        </Button>

        <View className="flex-row justify-center mt-2">
          <Text className="text-gray-500">Don&apos;t have an account? </Text>
          <Link href="/register" asChild>
            <Pressable>
              <Text className="font-semibold text-[#E63946]">Register</Text>
            </Pressable>
          </Link>
        </View>
        <View className="flex-row justify-center mt-2">
          <Text className="text-gray-500">Forgot your password? </Text>
          <Link href="/forgot-password" asChild>
            <Pressable>
              <Text className="font-semibold text-[#E63946]">
                Reset Password
              </Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </View>
  );
}
