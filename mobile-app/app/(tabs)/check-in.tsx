import { View, Text } from "react-native";
import { useEffect, useState } from "react";
import { checkIn } from "@/services/locations";
import { CheckInLocation } from "@/types/Location";

export default function CheckIn() {
  const [location, setLocation] = useState<CheckInLocation[] | []>([]);
  const [selectedLocation, setSelectedLocation] =
    useState<CheckInLocation | null>(null);

  useEffect(() => {
    const checkInLocation = async () => {
      const locations = await checkIn();
      setLocation(locations);
    };
    checkInLocation();
  }, []);

  return (
    <View>
      <Text>CheckIn</Text>
      {location.map((location) => (
        <View key={location.name}>
          <Text>{location.name}</Text>
          <Text>{location.address}</Text>
        </View>
      ))}
    </View>
  );
}
