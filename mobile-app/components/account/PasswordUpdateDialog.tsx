import { useState } from "react";
import { View, Text, Alert, Pressable } from "react-native";
import { Lock, Eye, EyeOff } from "lucide-react-native";
import { updatePassword } from "@/services/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function PasswordUpdateDialog() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validatePassword = (pwd: string) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!#%*?&]{8,}$/;
    return regex.test(pwd);
  };

  const handleSubmit = async () => {
    if (password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters");
      return;
    }

    if (!validatePassword(password)) {
      Alert.alert(
        "Error",
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!#%*?&)."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords don&apos;t match");
      return;
    }

    setIsLoading(true);

    try {
      await updatePassword(password);
      Alert.alert("Success", "Password updated successfully!");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to update password"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Pressable className="flex flex-row gap-4 items-center">
          <View className="p-2 rounded-md">
            <Lock size={32} color="#D2042D" />
          </View>
          <View className="flex-1 gap-1">
            <Text className="font-bold">Password</Text>
            <Text>********</Text>
          </View>
        </Pressable>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#D2042D]">
            Update Password
          </DialogTitle>
          <DialogDescription>
            Enter your new password. Make sure it&apos;s at least 8 characters
            long and contains at least one uppercase letter, one lowercase
            letter, one number, and one special character (@$!#%*?&).
          </DialogDescription>
        </DialogHeader>
        <View className="gap-4">
          <View className="gap-2">
            <Text className="text-sm font-medium text-[#D2042D]">
              New Password
            </Text>
            <View className="relative">
              <Input
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your new password"
                secureTextEntry={!showPassword}
                className="pr-10 bg-white text-black"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2"
                onPress={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={16} color="#6B7280" />
                ) : (
                  <Eye size={16} color="#6B7280" />
                )}
              </Button>
            </View>
          </View>
          <View className="gap-2">
            <Text className="text-sm font-medium text-[#D2042D]">
              Confirm New Password
            </Text>
            <Input
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm your new password"
              secureTextEntry={true}
              className="bg-white text-black"
            />
          </View>
        </View>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              variant="outline"
              onPress={handleCancel}
              disabled={isLoading}
              className="bg-white text-black cursor-pointer active:bg-[#D2042D]"
            >
              <Text>Cancel</Text>
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              onPress={handleSubmit}
              disabled={isLoading || !password || !confirmPassword}
              className="bg-[#D2042D] text-white hover:bg-[#D2042D]/90 cursor-pointer"
            >
              <Text className="text-white font-medium">
                {isLoading ? "Updating..." : "Update Password"}
              </Text>
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
