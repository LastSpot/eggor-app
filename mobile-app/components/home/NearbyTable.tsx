import { View, Text, Pressable } from "react-native";
import { useEffect, useState } from "react";
import { getNearbyLocations } from "@/services/locations";
import { DisplayLocation } from "@/types/Location";
import LocationCard from "./LocationCard";
import Loading from "../loading";
import { Link } from "expo-router";

export default function NearbyTable() {
  const [nearbyLocations, setNearbyLocations] = useState<DisplayLocation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNearbyLocations = async () => {
      try {
        setLoading(true);
        const data = await getNearbyLocations();
        setNearbyLocations(data || []);
      } catch (err) {
        console.error("Error fetching nearby locations:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchNearbyLocations();
  }, []);

  if (loading) {
    return (
      <View className="mt-8 gap-10">
        <Text className="text-4xl font-bold mb-4">Nearby Locations</Text>
        <Loading />
      </View>
    );
  }

  // Group locations into rows of 2
  const groupedLocations = [];
  for (let i = 0; i < nearbyLocations.length; i += 2) {
    groupedLocations.push(nearbyLocations.slice(i, i + 2));
  }

  return (
    <View className="mt-8">
      <Text className="text-4xl font-bold mb-4">Nearby Locations</Text>

      {nearbyLocations.length === 0 ? (
        <Text className="text-gray-500 italic">No nearby locations found</Text>
      ) : (
        <View className="justify-center items-center m-auto">
          {groupedLocations.map((row, rowIndex) => (
            <View key={rowIndex} className="flex-row">
              {row.map((location) => (
                <Link
                  href={{
                    pathname: "/location/[locationId]",
                    params: { locationId: location.id },
                  }}
                  key={location.id}
                  asChild
                >
                  <Pressable className="flex-1">
                    <LocationCard location={location} />
                  </Pressable>
                </Link>
              ))}
              {/* Fill empty space if odd number of items in last row */}
              {row.length === 1 && <View className="flex-1" />}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
