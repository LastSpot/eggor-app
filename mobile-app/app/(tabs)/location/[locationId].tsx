import { View, Text, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { getLocationById } from "@/services/locations";
import { DisplayLocation } from "@/types/Location";
import { Image } from "expo-image";
import Loading from "@/components/loading";
import { ArrowLeft, UtensilsCrossed } from "lucide-react-native";
import { capitalizeFirstLetter } from "@/lib/utils";

export default function LocationScreen() {
  const { locationId } = useLocalSearchParams<{ locationId: string }>();
  const router = useRouter();
  const [location, setLocation] = useState<DisplayLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchLocation = async () => {
      if (!locationId) return;

      try {
        setLoading(true);
        setError(null);
        const data = await getLocationById(locationId);
        setLocation(data);
      } catch (err) {
        console.error("Error fetching location:", err);
        setError(
          err instanceof Error ? err.message : "Failed to load location"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLocation();
  }, [locationId]);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Loading />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center bg-white p-4">
        <Text className="text-red-500 text-center text-lg mb-4">
          Error loading location
        </Text>
        <Text className="text-gray-600 text-center">{error}</Text>
      </View>
    );
  }

  if (!location) {
    return (
      <View className="flex-1 justify-center items-center bg-white p-4">
        <Text className="text-gray-500 text-center text-lg">
          Location not found
        </Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Back Button */}
      <View className="absolute left-4 z-10 mt-4 ml-2">
        <Pressable
          onPress={() => router.back()}
          className="w-10 h-10 bg-white rounded-full shadow-sm items-center justify-center border border-gray-200"
        >
          <ArrowLeft size={20} color="black" />
        </Pressable>
      </View>

      {/* Header with Logo */}
      <View className="items-center py-8 px-4">
        {/* Logo */}
        <View className="w-32 h-32 bg-white rounded-2xl overflow-hidden shadow-sm mb-4">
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

        {/* Name */}
        <Text className="text-2xl font-bold text-gray-900 text-center mb-2">
          {location.name}
        </Text>

        {/* Location Type */}
        <Text className="text-lg text-gray-600 text-center mb-4">
          {capitalizeFirstLetter(location.location_type)}
        </Text>

        {/* Address */}
        <Text className="text-lg text-gray-600 text-center mb-4">
          {location.address}
        </Text>

        {/* Cashback Badge */}
        <View className="rounded-full">
          <Text className="text-green-500 font-semibold text-lg">
            Up to {location.cashback_rate}% cashback
          </Text>
        </View>
      </View>

      {/* Content */}
      <View className="p-6">
        {/* Details Section */}
        <View className="mb-8">
          <Text className="text-xl font-bold mb-4">Details</Text>

          {/* Name */}
          <View className="flex-col p-4">
            <Text className="text-sm font-medium text-gray-500">Name</Text>
            <Text className="text-lg text-gray-900">{location.name}</Text>
          </View>

          {/* Address */}
          <View className="flex-col p-4">
            <Text className="text-sm font-medium text-gray-500">Address</Text>
            <Text className="text-lg text-gray-900">{location.address}</Text>
          </View>

          {/* Cashback Rate */}
          <View className="flex-col p-4 rounded-lg">
            <Text className="text-sm font-medium text-gray-500">
              Cashback Rate
            </Text>
            <Text className="text-lg text-gray-900">
              {location.cashback_rate}%
            </Text>
          </View>
        </View>

        {/* How it Works Section */}
        <View>
          <Text className="text-xl font-bold text-gray-900 mb-4">
            How it Works
          </Text>
          <View className="space-y-3">
            <Text className="text-gray-700 leading-6">
              1. Visit this location and make a purchase
            </Text>
            <Text className="text-gray-700 leading-6">
              2. Use your registered payment method
            </Text>
            <Text className="text-gray-700 leading-6">
              3. Earn up to {location.cashback_rate}% cashback automatically
            </Text>
            <Text className="text-gray-700 leading-6">
              4. Cashback will be credited to your wallet
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
