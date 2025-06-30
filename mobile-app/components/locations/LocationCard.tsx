import { DisplayLocation } from "@/types/Location";
import { Image } from "expo-image";
import { View, Text } from "react-native";
import { UtensilsCrossed } from "lucide-react-native";
import { useState } from "react";

export default function LocationCard({
  location,
}: {
  location: DisplayLocation;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <View className="flex-1 p-2 rounded-lg justify-center items-center">
      {/* Logo */}
      <View className="mb-3">
        <View className="w-48 h-48 rounded-lg overflow-hidden">
          {location.logo_url && !imageError ? (
            <Image
              source={{ uri: location.logo_url }}
              style={{ width: "100%", height: "100%" }}
              contentFit="contain"
              transition={200}
              onError={(error) => {
                console.log(
                  `Image failed to load for ${location.name}:`,
                  error
                );
                setImageError(true);
              }}
            />
          ) : (
            <View className="w-full h-full bg-gray-100 justify-center items-center">
              <UtensilsCrossed size={48} color="#6B7280" />
              <Text className="text-xs text-gray-400 mt-2 text-center">
                No image available
              </Text>
            </View>
          )}
        </View>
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
