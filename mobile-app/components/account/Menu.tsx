import { View, Text, Pressable } from "react-native";
import {
  Mail,
  LogOut,
  FileText,
  ShieldCheck,
  PenTool,
  HelpCircle,
  HandCoins,
  Lock,
} from "lucide-react-native";
import { User } from "@/types/User";
import { Link, router } from "expo-router";
import { Button } from "@/components/ui/button";
import useAuth from "@/hooks/useAuth";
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
import EmailUpdateDialog from "./EmailUpdateDialog";
import PasswordUpdateDialog from "./PasswordUpdateDialog";

export default function Menu({ user }: { user: User }) {
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    router.replace("/");
  };

  return (
    <View className="flex flex-col gap-8 p-4 text-lg">
      {/* Email */}
      <EmailUpdateDialog currentEmail={user.email} />
      {/* Password */}
      <PasswordUpdateDialog />
      {/* Account Payouts */}
      <View className="flex flex-row gap-4 items-center">
        <View className="p-2 rounded-md">
          <HandCoins size={32} color="#D2042D" />
        </View>
        <View className="flex-1 gap-1">
          <Link href="/payouts?from=account">
            <Text className="font-bold">Payouts</Text>
          </Link>
        </View>
      </View>
      {/* Settings */}
      {/* <View className="flex flex-row gap-4 items-center">
        <View className="p-2 rounded-md">
          <Settings size={32} color="#D2042D" />
        </View>
        <View className="flex-1 gap-1">
          <Link href="/settings">
            <Text className="font-bold">Settings</Text>
          </Link>
        </View>
      </View> */}
      {/* Notification */}
      {/* <View className="flex flex-row gap-4 items-center">
        <View className="p-2 rounded-md">
          <Bell size={32} color="#D2042D" />
        </View>
        <View className="flex-1 gap-1">
          <Link href="/notification">
            <Text className="font-bold">Notification</Text>
          </Link>
        </View>
      </View> */}
      {/* Terms of Service */}
      <View className="flex flex-row gap-4 items-center">
        <View className="p-2 rounded-md">
          <FileText size={32} color="#D2042D" />
        </View>
        <View className="flex-1 gap-1">
          {}
          {/* @ts-ignore – route not yet implemented */}
          <Link href="/terms-of-service">
            <Text className="font-bold">Terms of Service</Text>
          </Link>
        </View>
      </View>
      {/* Privacy Policy */}
      <View className="flex flex-row gap-4 items-center">
        <View className="p-2 rounded-md">
          <ShieldCheck size={32} color="#D2042D" />
        </View>
        <View className="flex-1 gap-1">
          {}
          {/* @ts-ignore */}
          <Link href="https://eggor.framer.website/legal/privacy-policy">
            <Text className="font-bold">Privacy Policy</Text>
          </Link>
        </View>
      </View>
      {/* Feedback */}
      <View className="flex flex-row gap-4 items-center">
        <View className="p-2 rounded-md">
          <PenTool size={32} color="#D2042D" />
        </View>
        <View className="flex-1 gap-1">
          {}
          {/* @ts-ignore */}
          <Link href="https://eggor.framer.website/contact">
            <Text className="font-bold">Feedback</Text>
          </Link>
        </View>
      </View>
      {/* Help */}
      <View className="flex flex-row gap-4 items-center">
        <View className="p-2 rounded-md">
          <HelpCircle size={32} color="#D2042D" />
        </View>
        <View className="flex-1 gap-1">
          {}
          {/* @ts-ignore */}
          <Link href="/help">
            <Text className="font-bold">Help</Text>
          </Link>
        </View>
      </View>
      {/* Sign out */}
      <View className="w-full">
        <Button
          variant="destructive"
          className="flex-row items-center justify-center gap-2 py-3 w-full bg-red-500"
          onPress={handleSignOut}
        >
          <LogOut size={20} color="white" />
          <Text className="font-bold text-white">Log out</Text>
        </Button>
      </View>
    </View>
  );
}
