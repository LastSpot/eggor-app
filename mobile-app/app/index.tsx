import { View, Text, Dimensions } from "react-native";

import IntroImage from "@/assets/images/intro_img.svg";

const { width } = Dimensions.get('window');

export default function Index() {
  return (
    <View className="flex flex-col justify-center gap-2">
      <IntroImage width={width} height={undefined} preserveAspectRatio="xMidYMid meet" />
      <View className="flex flex-col items-center justify-center gap-3">
        <Text className="text-3xl font-bold">Crack Fast - Cash Faster</Text>
        <Text className="text-gray-500 font-medium text-center p-2">Instant cashback on every dine-in—no waits, no minimums. Your rewards, ready when you are.</Text>
      </View>
    </View>
  );
}
