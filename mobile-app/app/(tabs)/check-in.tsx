import { View, ScrollView } from "react-native";
import { useEffect, useState, useCallback } from "react";
import { checkIn, reverseGeocode } from "@/services/locations";
import { CheckInLocation } from "@/types/Location";
import { capitalizeFirstLetter } from "@/lib/utils";
import useAuth from "@/hooks/useAuth";
import { insertCheckin } from "@/services/checkins";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useFocusEffect } from "expo-router";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { MapPinned, TriangleAlert } from "lucide-react-native";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function CheckIn() {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const contentInsets = {
    top: insets.top,
    bottom: insets.bottom,
    left: 12,
    right: 12,
  };

  const [location, setLocation] = useState<CheckInLocation[] | []>([]);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [actualLocation, setActualLocation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const handleCheckIn = async () => {
    const checkinSplit = selectedAddress?.split(":");
    try {
      setIsLoading(true);
      if (checkinSplit && checkinSplit.length > 1) {
        await insertCheckin({
          user_id: user?.id || "",
          checkin_location:
            "Coordinates based - " + checkinSplit[1].trim() || "",
          actual_estimate_location: actualLocation || "",
        });
      } else {
        await insertCheckin({
          user_id: user?.id || "",
          checkin_location: selectedLocation || "",
          actual_estimate_location: actualLocation || "",
        });
      }
    } catch (error) {
      console.log(error);
      <Alert icon={TriangleAlert} variant="destructive" className="max-w-xl">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error instanceof Error ? error.message : "Check-in failed"}
        </AlertDescription>
      </Alert>;
    } finally {
      setIsLoading(false);
    }
  };

  const checkInLocation = useCallback(async () => {
    try {
      setIsLoading(true);
      const [locations, address] = await Promise.all([
        checkIn(),
        reverseGeocode(),
      ]);

      // Structure the address as a proper CheckInLocation object
      const userLocationItem = {
        name: "Current Coordinates",
        address: "Estimate location: " + address, // address is just a string from reverseGeocode
      };

      setActualLocation(address);
      // Add user's current location at the bottom
      setLocation([...locations, userLocationItem]);

      // Set default selection to first location if available
      if (locations && locations.length > 0) {
        setSelectedAddress(locations[0].address);
        setSelectedLocation(
          capitalizeFirstLetter(locations[0].name) +
            " - " +
            locations[0].address
        );
      } else {
        setSelectedAddress(userLocationItem.address);
        setSelectedLocation(userLocationItem.name);
      }
    } catch (error) {
      console.error("Error checking in:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial fetch on mount
  useEffect(() => {
    checkInLocation();
  }, [checkInLocation]);

  // Refetch whenever the screen gains focus
  useFocusEffect(
    useCallback(() => {
      checkInLocation();
    }, [checkInLocation])
  );

  return (
    <View className="flex flex-col flex-1 bg-white p-6">
      {/* Location Selector */}
      <Select
        value={
          selectedAddress && selectedLocation
            ? {
                value: selectedAddress,
                label: selectedLocation.split(" - ")[0],
              }
            : undefined
        }
        onValueChange={(value) => {
          setSelectedAddress(value?.value || null);
          setSelectedLocation(value?.label || null);
        }}
      >
        <SelectTrigger className="bg-white border border-gray-300 rounded-lg">
          <SelectValue
            className="text-black text-sm native:text-lg"
            placeholder={
              isLoading ? "Finding your location..." : "Select a location"
            }
          />
        </SelectTrigger>
        <SelectContent
          insets={contentInsets}
          className="w-full bg-white rounded-lg border border-gray-300"
        >
          <ScrollView>
            <SelectGroup>
              <SelectLabel className="text-black font-semibold">
                Nearby Locations
              </SelectLabel>
              {isLoading ? (
                <SelectItem
                  value=""
                  label="Loading..."
                  className="text-gray-500"
                >
                  Loading locations...
                </SelectItem>
              ) : location.length > 0 ? (
                location.map((location) => (
                  <SelectItem
                    key={location.name}
                    value={location.address}
                    label={
                      capitalizeFirstLetter(location.name) +
                      " - " +
                      location.address
                    }
                    className="text-black bg-white"
                  >
                    {capitalizeFirstLetter(location.name)}
                  </SelectItem>
                ))
              ) : (
                <SelectItem
                  value=""
                  label="No locations found"
                  className="text-gray-500"
                >
                  No nearby locations found
                </SelectItem>
              )}
            </SelectGroup>
          </ScrollView>
        </SelectContent>
      </Select>
      {/* Check In Button */}
      <View className="flex-1 justify-between items-center mt-80">
        <Button
          size="lg"
          className="bg-blue-500 rounded-full"
          onPress={handleCheckIn}
          disabled={isLoading}
        >
          <MapPinned />
        </Button>
      </View>
    </View>
  );
}
