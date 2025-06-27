import { View, Text } from "react-native";
import {
  Mail,
  Settings,
  LogOut,
  Phone,
  Bell,
  FileText,
  ShieldCheck,
  Megaphone,
  PenTool,
  HelpCircle,
} from "lucide-react-native";
import { User } from "@/types/User";
import { Link, router } from "expo-router";
import { Button } from "@/components/ui/button";
import useAuth from "@/hooks/useAuth";

export default function Menu({ user }: { user: User }) {
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    router.replace("/");
  };

  return (
    <View className="flex flex-col gap-8 p-4 text-lg">
      {/* Email */}
      <View className="flex flex-row gap-4 items-center">
        <View className="bg-gray-50 p-2 rounded-md">
          <Mail size={32} color="black" />
        </View>
        <View className="flex-1 gap-1">
          <Text className="font-bold">Email</Text>
          <Text>{user.email}</Text>
        </View>
      </View>
      {/* Phone */}
      <View className="flex flex-row gap-4 items-center">
        <View className="bg-gray-50 p-2 rounded-md">
          <Phone size={32} color="black" />
        </View>
        <View className="flex-1 gap-1">
          <Text className="font-bold">Phone</Text>
          <Text>+1 (555) 555-5555</Text>
        </View>
      </View>
      {/* Settings */}
      <View className="flex flex-row gap-4 items-center">
        <View className="bg-gray-50 p-2 rounded-md">
          <Settings size={32} color="black" />
        </View>
        <View className="flex-1 gap-1">
          <Link href="/settings">
            <Text className="font-bold">Settings</Text>
          </Link>
        </View>
      </View>
      {/* Notification */}
      <View className="flex flex-row gap-4 items-center">
        <View className="bg-gray-50 p-2 rounded-md">
          <Bell size={32} color="black" />
        </View>
        <View className="flex-1 gap-1">
          <Link href="/notification">
            <Text className="font-bold">Notification</Text>
          </Link>
        </View>
      </View>
      {/* Terms of Service */}
      <View className="flex flex-row gap-4 items-center">
        <View className="bg-gray-50 p-2 rounded-md">
          <FileText size={32} color="black" />
        </View>
        <View className="flex-1 gap-1">
          {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
          {/* @ts-ignore – route not yet implemented */}
          <Link href="/terms-of-service">
            <Text className="font-bold">Terms of Service</Text>
          </Link>
        </View>
      </View>
      {/* Privacy Policy */}
      <View className="flex flex-row gap-4 items-center">
        <View className="bg-gray-50 p-2 rounded-md">
          <ShieldCheck size={32} color="black" />
        </View>
        <View className="flex-1 gap-1">
          {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
          {/* @ts-ignore */}
          <Link href="/privacy-policy">
            <Text className="font-bold">Privacy Policy</Text>
          </Link>
        </View>
      </View>
      {/* Feedback */}
      <View className="flex flex-row gap-4 items-center">
        <View className="bg-gray-50 p-2 rounded-md">
          <PenTool size={32} color="black" />
        </View>
        <View className="flex-1 gap-1">
          {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
          {/* @ts-ignore */}
          <Link href="/feedback">
            <Text className="font-bold">Feedback</Text>
          </Link>
        </View>
      </View>
      {/* Help */}
      <View className="flex flex-row gap-4 items-center">
        <View className="bg-gray-50 p-2 rounded-md">
          <HelpCircle size={32} color="black" />
        </View>
        <View className="flex-1 gap-1">
          {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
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
          className="flex-row items-center justify-center gap-2 py-3 w-full"
          onPress={handleSignOut}
        >
          <LogOut size={20} color="white" />
          <Text className="font-bold text-white">Sign out</Text>
        </Button>
      </View>
    </View>
  );
}
