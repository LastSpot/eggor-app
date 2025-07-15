import { ActivityIndicator, View, Image } from "react-native";
const EggorLogo = require("@/assets/images/eggor-logo.png");

export default function Loading() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Image source={EggorLogo} className="animate-bounce" />
      <ActivityIndicator size="large" />
    </View>
  );
}
