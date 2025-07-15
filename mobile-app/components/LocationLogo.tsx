import { Image } from "expo-image";
import { View, Text, Animated } from "react-native";
import { UtensilsCrossed } from "lucide-react-native";
import { useState, useEffect, useRef } from "react";

const EggorLogo = require("@/assets/images/eggor-logo.png");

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
  const [isLoading, setIsLoading] = useState(true);
  const bounceAnim = useRef(new Animated.Value(0)).current;

  const isLarge = size === "large";
  const containerClass = isLarge
    ? "w-32 h-32 rounded-2xl"
    : "w-48 h-48 rounded-lg";
  const iconSize = isLarge ? 48 : 48;

  // Bouncing animation for loading
  useEffect(() => {
    if (isLoading) {
      const bounce = Animated.loop(
        Animated.sequence([
          Animated.timing(bounceAnim, {
            toValue: -10,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(bounceAnim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      );
      bounce.start();
      return () => bounce.stop();
    }
  }, [isLoading, bounceAnim]);

  return (
    <View
      className={`bg-white flex justify-center items-center overflow-hidden shadow-sm ${containerClass}`}
    >
      {isLoading && logo_url && !imageError && (
        <Animated.View
          style={{
            position: "absolute",
            zIndex: 10,
            transform: [{ translateY: bounceAnim }],
          }}
        >
          <Image
            source={EggorLogo}
            style={{ width: iconSize, height: iconSize }}
            contentFit="contain"
          />
        </Animated.View>
      )}

      {logo_url && !imageError ? (
        <Image
          source={{ uri: logo_url }}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
          transition={200}
          onLoadStart={() => setIsLoading(true)}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setImageError(true);
            setIsLoading(false);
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
