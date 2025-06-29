import { DisplayLocation } from "@/types/Location";
import { Image } from "expo-image";
import { View, Text } from "react-native";

export default function LocationCard({
  location,
}: {
  location: DisplayLocation;
}) {
  return (
    <View className="flex-1 p-2 rounded-lg justify-center items-center">
      {/* Logo */}
      <View className="mb-3">
        <View className="w-48 h-48 rounded-lg overflow-hidden">
          <Image
            source={{ uri: location.logo_url }}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
            transition={200}
          />
        </View>
      </View>

      {/* Name */}
      <Text className="text-lg font-semibold text-gray-900" numberOfLines={2}>
        {location.name}
      </Text>

      {/* Cashback Rate */}
      <Text className="text-sm text-gray-600" numberOfLines={2}>
        Up to {location.cashback_rate}% cashback
      </Text>
    </View>
  );
}
