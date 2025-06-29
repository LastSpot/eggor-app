import { View, Text } from "react-native";
import { useState, useEffect } from "react";
import { DisplayLocation } from "@/types/Location";
import { getLocations } from "@/services/locations";

export default function Search() {
  const [locations, setLocations] = useState<DisplayLocation[]>([]);

  return (
    <View>
      <Text>Search</Text>
    </View>
  );
}
