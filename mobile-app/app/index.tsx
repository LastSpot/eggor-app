import { View, Text, Dimensions, ScrollView } from "react-native";
import IntroImage from "@/assets/images/intro_img.svg";
import { Button } from "~/components/ui/button";
import { Link, Redirect } from "expo-router";
import useAuth from "@/hooks/useAuth";

const { width } = Dimensions.get("window");

export default function IntroScreen() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Loading...</Text>
      </View>
    );
  }

  if (user) {
    return <Redirect href="/home" />;
  }

  return (
    <ScrollView
      className="flex-1 bg-white"
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
      }}
    >
      {/* Main content */}
      <View className="items-center gap-4">
        <IntroImage width={width * 1} preserveAspectRatio="xMidYMid meet" />
        <View className="items-center gap-3">
          <Text className="text-3xl font-bold text-center">
            Crack Fast - Cash Faster
          </Text>
          <Text className="text-gray-500 font-medium text-center p-2">
            Instant cashback on every dine-in—no waits, no minimums. Your
            rewards, ready when you are.
          </Text>
          <Button className="rounded-full bg-[#E63946]">
            <Link href="/register">
              <Text className="font-semibold text-xl text-white">Register</Text>
            </Link>
          </Button>
          <Button variant="secondary" className="rounded-full bg-[#D2042D] ">
            <Link href="/login">
              <Text className="font-semibold text-xl text-white">Log in</Text>
            </Link>
          </Button>
        </View>
      </View>

      {/* Footer */}
      <Text className="text-center text-gray-500 text-sm w-3/4">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </Text>
    </ScrollView>
  );
}
