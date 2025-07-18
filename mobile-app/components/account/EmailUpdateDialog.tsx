import { useState } from "react";
import { View, Text, Alert, Pressable } from "react-native";
import { Mail } from "lucide-react-native";
import { updateEmail } from "@/services/auth";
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

interface EmailUpdateDialogProps {
  currentEmail: string;
}

export default function EmailUpdateDialog({
  currentEmail,
}: EmailUpdateDialogProps) {
  const [email, setEmail] = useState(currentEmail);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (email === currentEmail) {
      Alert.alert("Error", "Please enter a different email address");
      return;
    }

    if (!email || !email.includes("@")) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      await updateEmail(email);
      Alert.alert(
        "Success",
        "Email updated successfully! Please check your new email for confirmation."
      );
      setEmail(currentEmail);
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to update email"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setEmail(currentEmail);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Pressable className="flex flex-row gap-4 items-center">
          <View className="p-2 rounded-md">
            <Mail size={32} color="#D2042D" />
          </View>
          <View className="flex-1 gap-1">
            <Text className="font-bold">Email</Text>
            <Text>{currentEmail}</Text>
          </View>
        </Pressable>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#D2042D]">
            Update Email Address
          </DialogTitle>
          <DialogDescription>
            Enter your new email address. You&apos;ll need to confirm the change
            via email.
          </DialogDescription>
        </DialogHeader>
        <View className="space-y-4">
          <View className="gap-4">
            <Text className="text-sm font-medium text-[#D2042D]">
              New Email Address
            </Text>
            <Input
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your new email"
              keyboardType="email-address"
              autoCapitalize="none"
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
              disabled={isLoading || email === currentEmail}
              className="bg-[#D2042D] text-white hover:bg-[#D2042D]/90 cursor-pointer"
            >
              <Text className="text-white font-medium">
                {isLoading ? "Updating..." : "Update Email"}
              </Text>
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
