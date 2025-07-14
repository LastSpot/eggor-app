import { Image } from "expo-image";
import { View, Text } from "react-native";
import { UtensilsCrossed } from "lucide-react-native";
import { useState } from "react";

interface LocationLogoProps {
  logo_url?: string;
  // name: string;
  size?: "small" | "large";
  className?: string;
}

export default function LocationLogo({
  logo_url,
  // name,
  size = "small",
}: LocationLogoProps) {
  const [imageError, setImageError] = useState(false);

  const isLarge = size === "large";
  const containerClass = isLarge
    ? "w-32 h-32 rounded-2xl"
    : "w-48 h-48 rounded-lg";
  const iconSize = isLarge ? 48 : 48;

  return (
    <View
      className={`bg-white flex justify-center items-center overflow-hidden shadow-sm ${containerClass}`}
    >
      {logo_url && !imageError ? (
        <Image
          source={{ uri: logo_url }}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
          transition={200}
          onError={() => {
            setImageError(true);
          }}
        />
      ) : (
        <View className="w-full h-full bg-gray-100 flex flex-col justify-center items-center">
          <UtensilsCrossed size={iconSize} color="#6B7280" />
          <Text className="text-xs text-gray-400 mt-2 text-center">
            No image available
          </Text>
        </View>
      )}
    </View>
  );
}
