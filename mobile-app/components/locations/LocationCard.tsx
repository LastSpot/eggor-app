import { DisplayLocation } from "@/types/Location";
import { View, Text } from "react-native";
import LocationLogo from "../LocationLogo";

export default function LocationCard({
  location,
}: {
  location: DisplayLocation;
}) {
  return (
    <View className="flex-1 p-2 rounded-3xl justify-center items-center">
      {/* Logo */}
      <View className="mb-3">
        <LocationLogo
          logo_url={location.logo_url}
          // name={location.name}
          size="small"
        />
      </View>

      {/* Name */}
      <Text className="text-lg font-semibold text-gray-900" numberOfLines={2}>
        {location.name}
      </Text>

      {/* Cashback Rate */}
      <Text className="text-sm text-gray-700" numberOfLines={2}>
        Up to {location.cashback_rate}% cashback
      </Text>
    </View>
  );
}
