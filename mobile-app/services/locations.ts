import { supabase } from "@/lib/supabase";
import * as Location from "expo-location";
import { DisplayLocation } from "@/types/Location";

async function getUserLocation() {
  const userLocation = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });
  return {
    latitude: userLocation.coords.latitude,
    longitude: userLocation.coords.longitude,
  };
}

export async function getLocations() {
  const { data, error } = await supabase.from("locations").select("*");
  if (error) {
    throw error;
  }
  return data;
}

export async function getLocationById(
  id: string
): Promise<DisplayLocation | null> {
  try {
    const { data, error } = await supabase
      .from("locations")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error fetching location by ID:", error);
      throw error;
    }

    if (!data) {
      return null;
    }

    // Map to DisplayLocation type
    return {
      id: data.id.toString(),
      name: data.name,
      address: data.address,
      logo_url: data.logo_url,
      cashback_rate: data.cashback_rate,
    };
  } catch (error) {
    console.error("Error in getLocationById:", error);
    throw error;
  }
}

export async function getNearbyLocations(): Promise<DisplayLocation[]> {
  try {
    const { latitude, longitude } = await getUserLocation();

    const { data, error } = await supabase.rpc("get_nearby_locations", {
      p_user_lat: latitude,
      p_user_lon: longitude,
      p_limit: 25,
      p_max_distance_meters: 1000, // Adjust for max distance, 1000m = 1km
    });

    if (error) {
      console.error("Database RPC error:", error);
      throw error;
    }

    if (!data || data.length === 0) {
      return [];
    }

    // Map database response to DisplayLocation type (only id, name, address)
    const mappedLocations: DisplayLocation[] = data.map((location: any) => ({
      id: location.id.toString(), // Convert BIGINT to string
      name: location.name,
      address: location.address,
      logo_url: location.logo_url,
      cashback_rate: location.cashback_rate,
    }));

    return mappedLocations;
  } catch (error) {
    console.error("Error in getNearbyLocations:", error);
    throw error;
  }
}
