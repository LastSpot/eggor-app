import { View, Text, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { getLocationById } from "@/services/locations";
import { DisplayLocation } from "@/types/Location";
import { Image } from "expo-image";
import Loading from "@/components/loading";

export default function LocationScreen() {
  const { locationId } = useLocalSearchParams<{ locationId: string }>();
  const [location, setLocation] = useState<DisplayLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
      {/* Header with Logo */}
      <View className="items-center py-8 px-4">
        <View className="w-32 h-32 bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm mb-4">
          <Image
            source={{ uri: location.logo_url }}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
            transition={200}
          />
        </View>

        <Text className="text-2xl font-bold text-gray-900 text-center mb-2">
          {location.name}
        </Text>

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

          <View className="space-y-4">
            <View className="flex-row items-center p-4 rounded-lg">
              <Text className="text-lg">🏪</Text>
              <View className="ml-3 flex-1">
                <Text className="text-sm font-medium text-gray-500">Name</Text>
                <Text className="text-lg text-gray-900">{location.name}</Text>
              </View>
            </View>

            <View className="flex-row items-center p-4 rounded-lg">
              <Text className="text-lg">📍</Text>
              <View className="ml-3 flex-1">
                <Text className="text-sm font-medium text-gray-500">
                  Address
                </Text>
                <Text className="text-lg text-gray-900">
                  {location.address}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center p-4 rounded-lg">
              <Text className="text-lg">💰</Text>
              <View className="ml-3 flex-1">
                <Text className="text-sm font-medium text-gray-500">
                  Cashback Rate
                </Text>
                <Text className="text-lg text-gray-900">
                  {location.cashback_rate}%
                </Text>
              </View>
            </View>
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
