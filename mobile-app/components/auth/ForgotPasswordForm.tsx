import React, { useState, useEffect } from "react";
import { View, Text, Alert, Image } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { forgotPassword } from "@/services/auth";

const EggorLogo = require("@/assets/images/eggor-logo.png");

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  async function handleForgotPassword() {
    setLoading(true);
    try {
      await forgotPassword(email);
      setSubmitted(true);
    } catch (error) {
      Alert.alert(
        "Forgot Password failed",
        error instanceof Error ? error.message : "Forgot Password failed"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (submitted) {
      setTimeout(() => {
        router.replace("/login");
      }, 3000);
    }
  }, [submitted, router]);

  if (submitted) {
    return (
      <View className="flex-1 p-12 gap-y-4 bg-white items-center justify-center text-center">
        <Text className="text-4xl font-bold tracking-tighter text-[#E63946]">
          Reset Password Sent
        </Text>
        <Image
          source={EggorLogo}
          className="mt-20 animate-bounce w-50 h-50"
          resizeMode="contain"
        />
        <Text className="text-base text-gray-500 mt-2 text-center">
          Please check your email for a reset link. Redirecting to login in 3
          seconds...
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 justify-center p-8 gap-y-4 bg-white">
      <View className="items-center">
        <Text className="text-4xl font-bold tracking-tighter text-[#E63946]">
          Forgot Password
        </Text>
        <Text className="text-base text-gray-500 mt-2">
          Please enter your email to reset your password.
        </Text>
      </View>

      <Input
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        className="bg-white border-2 border-gray-300 rounded-2xl text-black overflow-hidden"
      />

      <View className="mt-4 gap-y-4">
        <Button
          className="rounded-full py-3 bg-[#E63946]"
          onPress={handleForgotPassword}
          disabled={loading}
        >
          <Text className="font-semibold text-xl text-white">
            {loading ? "Sending reset email..." : "Send Reset Email"}
          </Text>
        </Button>
      </View>
    </View>
  );
}
