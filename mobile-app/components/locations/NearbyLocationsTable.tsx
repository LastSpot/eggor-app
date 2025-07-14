import { View, Text, Pressable } from "react-native";
import { useEffect, useState, useMemo, useCallback } from "react";
import { getNearbyLocations } from "@/services/locations";
import { DisplayLocation } from "@/types/Location";
import LocationCard from "./LocationCard";
import Loading from "../loading";
import { useFocusEffect, Link } from "expo-router";

export default function NearbyLocationsTable() {
  const [nearbyLocations, setNearbyLocations] = useState<DisplayLocation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNearbyLocations = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getNearbyLocations();
      // console.log("Nearby locations:", data);
      setNearbyLocations(data || []);
    } catch (err) {
      console.error("Error fetching nearby locations:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch on mount
  useEffect(() => {
    fetchNearbyLocations();
  }, [fetchNearbyLocations]);

  // Refetch whenever the screen gains focus
  useFocusEffect(
    useCallback(() => {
      fetchNearbyLocations();
    }, [fetchNearbyLocations])
  );

  // Memoize the expensive grouping calculation
  const groupedLocations = useMemo(() => {
    const groups = [];
    for (let i = 0; i < nearbyLocations.length; i += 2) {
      groups.push(nearbyLocations.slice(i, i + 2));
    }
    return groups;
  }, [nearbyLocations]);

  if (loading) {
    return (
      <View className="mt-8 gap-10">
        <Text className="text-3xl font-bold mb-4 text-[#E63946]">
          Nearby Locations
        </Text>
        <Loading />
      </View>
    );
  }

  return (
    <View className="mt-8">
      <Text className="text-3xl font-bold mb-4 text-[#E63946]">
        Nearby Locations
      </Text>

      {nearbyLocations.length === 0 ? (
        <Text className="italic text-black/80">No nearby locations found</Text>
      ) : (
        <View className="justify-center items-center">
          {groupedLocations.map((row, rowIndex) => (
            <View key={rowIndex} className="flex-row">
              {row.map((location) => (
                <Link
                  href={{
                    pathname: "/location/[locationId]",
                    params: { locationId: location.id, from: "home" },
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
