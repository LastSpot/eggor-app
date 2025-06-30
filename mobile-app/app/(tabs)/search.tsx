import { View, Text, ScrollView, Pressable } from "react-native";
import { useState, useEffect, useMemo } from "react";
import { DisplayLocation } from "@/types/Location";
import { getLocations } from "@/services/locations";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react-native";
import LocationCard from "@/components/locations/LocationCard";
import { Link } from "expo-router";

export default function SearchPage() {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearchInput, setDebouncedSearchInput] = useState("");
  const [allLocations, setAllLocations] = useState<DisplayLocation[]>([]);

  // Fetch all locations on mount
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const locations = await getLocations();
        setAllLocations(locations || []);
      } catch (error) {
        console.error("Error fetching locations:", error);
      }
    };
    fetchLocations();
  }, []);

  // Debounce search input with 300ms delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchInput(searchInput);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Filter locations based on debounced search input
  const filteredLocations = useMemo(() => {
    if (!debouncedSearchInput.trim()) {
      return allLocations; // Show all locations when no search
    }

    const query = debouncedSearchInput.toLowerCase();
    return allLocations.filter(
      (location) =>
        location.name.toLowerCase().includes(query) ||
        location.address.toLowerCase().includes(query)
    );
  }, [allLocations, debouncedSearchInput]);

  // Memoize the expensive grouping calculation
  const groupedLocations = useMemo(() => {
    const groups = [];
    for (let i = 0; i < filteredLocations.length; i += 2) {
      groups.push(filteredLocations.slice(i, i + 2));
    }
    return groups;
  }, [filteredLocations]);

  const getHeaderText = () => {
    if (debouncedSearchInput.trim()) {
      return `Search Results (${filteredLocations.length})`;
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
            onChangeText={setSearchInput}
            autoCapitalize="none"
            className="flex-1 bg-transparent border-0 p-0 text-gray-900"
          />
        </View>

        {/* Results */}
        <View>
          {debouncedSearchInput.trim() && (
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              {getHeaderText()}
            </Text>
          )}

          {filteredLocations.length === 0 ? (
            <Text className="text-gray-500 italic text-center mt-8">
              {debouncedSearchInput.trim()
                ? `No locations found for "${debouncedSearchInput}"`
                : "No locations available"}
            </Text>
          ) : (
            <View className="justify-center items-center">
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
      </View>
    </ScrollView>
  );
}
