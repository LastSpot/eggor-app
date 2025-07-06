import { View, Text, ScrollView, Pressable } from "react-native";
import { useState, useEffect, useMemo } from "react";
import { DisplayLocation } from "@/types/Location";
import { searchLocations, getLocations } from "@/services/locations";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react-native";
import LocationCard from "@/components/locations/LocationCard";
import { Link } from "expo-router";
import { useDebouncedCallback } from "use-debounce";

export default function SearchPage() {
  const [searchInput, setSearchInput] = useState("");
  const [locations, setLocations] = useState<DisplayLocation[]>([]);
  const [filtering, setFiltering] = useState(false);

  useEffect(() => {
    const fetchLocations = async () => {
      const locations = await getLocations();
      console.log("All locations", locations);
      setLocations(locations);
    };
    fetchLocations();
  }, []);

  const handleSearch = useDebouncedCallback(async (query: string) => {
    if (query.trim()) {
      setFiltering(true);
    } else {
      setFiltering(false);
    }
    const results = await searchLocations(query);
    setLocations(results);
  }, 300);

  // Memoize the expensive grouping calculation
  const groupedLocations = useMemo(() => {
    const groups = [];
    for (let i = 0; i < locations.length; i += 2) {
      groups.push(locations.slice(i, i + 2));
    }
    return groups;
  }, [locations]);

  const getHeaderText = () => {
    if (filtering) {
      return `Search Results (${locations.length})`;
    }
  };

  return (
    <ScrollView className="flex-1 bg-white pt-2">
      <View className="p-4">
        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-50 border border-gray-100 rounded-full px-4 py-1 mb-2 gap-2">
          <Search size={20} color="#6B7280" />
          <Input
            placeholder="Search for a location..."
            value={searchInput}
            onChangeText={(text) => {
              setSearchInput(text);
              handleSearch(text);
            }}
            autoCapitalize="none"
            className="flex-1 bg-transparent border-0 p-0 text-gray-900"
          />
        </View>

        {/* Results */}
        <View>
          {searchInput.trim() && (
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              {getHeaderText()}
            </Text>
          )}

          {locations.length === 0 ? (
            <Text className="text-gray-500 italic text-center mt-8">
              {searchInput.trim()
                ? `No locations found for "${searchInput}"`
                : "No locations available"}
            </Text>
          ) : (
            <View className="justify-center items-center">
              {groupedLocations.map((row, rowIndex) => (
                <View key={rowIndex} className="flex-row">
                  {row.map((location: any) => (
                    <Link
                      href={{
                        pathname: "/location/[locationId]",
                        params: { locationId: location.id, from: "search" },
                      }}
                      key={location.id}
                      asChild
                    >
                      <Pressable className="flex-1">
                        <LocationCard location={location} />
                      </Pressable>
                    </Link>
                  ))}
                  {row.length === 1 && <View className="flex-1" />}
                </View>
              ))}
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}
