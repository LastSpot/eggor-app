import React, { useState } from "react";
import { View, Text, SafeAreaView, Alert, Pressable } from "react-native";
import { Link, useRouter } from "expo-router";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { supabase } from "@/lib/supabase";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSignUp() {
    if (password.length < 6) {
      Alert.alert(
        "Password is too short",
        "For security, your password must be at least 6 characters long."
      );
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Passwords do not match", "Please re-enter your password.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoading(false);
    if (error) {
      Alert.alert("Sign up failed", error.message);
    } else {
      Alert.alert(
        "Account created!",
        "Please check your email to verify your account and log in."
      );
      router.replace("/login");
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 justify-center p-8 gap-y-4">
        <View className="items-center">
          <Text className="text-4xl font-bold tracking-tighter">
            Create Account
          </Text>
          <Text className="text-base text-gray-500 mt-2">
            Let's get you started on your cashback journey.
          </Text>
        </View>

        <View className="gap-y-4">
          <Input
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            className="bg-white border-2 border-gray-300 rounded-2xl text-black"
          />
          <Input
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            className="bg-white border-2 border-gray-300 rounded-2xl text-black"
          />
          <Input
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            className="bg-white border-2 border-gray-300 rounded-2xl text-black"
          />
        </View>

        <View className="mt-4 gap-y-4">
          <Button
            className="bg-[#F2CC24] rounded-full py-3"
            onPress={handleSignUp}
            disabled={loading}
          >
            <Text className="font-semibold text-xl text-black">
              {loading ? "Creating Account..." : "Create Account"}
            </Text>
          </Button>

          <View className="flex-row justify-center mt-2">
            <Text className="text-gray-500">Already have an account? </Text>
            <Link href="/login" asChild>
              <Pressable>
                <Text className="font-semibold text-yellow-500">Login</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
