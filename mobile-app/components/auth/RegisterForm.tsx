import React, { useState } from "react";
import { View, Text, Alert, Pressable } from "react-native";
import { Link, useRouter } from "expo-router";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { signUp } from "@/services/auth";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function emailValidation() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Invalid email address");
      return false;
    }
    return true;
  }

  function passwordValidation() {
    const strongPassword = new RegExp(
      "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})"
    );
    if (!strongPassword.test(password)) {
      Alert.alert(
        "Password is not strong enough",
        "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character."
      );
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert("Passwords do not match", "Please re-enter your password.");
      return false;
    }
    return true;
  }

  async function handleSignUp() {
    if (!emailValidation() || !passwordValidation()) return;

    setLoading(true);
    try {
      await signUp(name, email, password);
      Alert.alert(
        "Account created!",
        "Please check your email to verify your account and log in."
      );
      router.replace("/login");
    } catch (error) {
      Alert.alert(
        "Sign up failed",
        error instanceof Error ? error.message : "Sign up failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View className="flex-1 justify-center p-8 gap-y-4 bg-white w-full text-black">
      <View className="items-center">
        <Text className="text-4xl font-bold tracking-tighter">
          Create Account
        </Text>
        <Text className="text-base text-gray-500 mt-2">
          Let&apos;s get you started on your cashback journey.
        </Text>
      </View>

      <View className="gap-y-4">
        <Input
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
          autoCapitalize="none"
          keyboardType="default"
          className="bg-white border-2 border-gray-300 rounded-2xl text-black overflow-hidden"
        />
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
          secureTextEntry
          className="bg-white border-2 border-gray-300 rounded-2xl text-black overflow-hidden"
        />
        <Input
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          className="bg-white border-2 border-gray-300 rounded-2xl text-black overflow-hidden"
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
              <Text className="font-semibold text-yellow-500">Log in</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </View>
  );
}
