import { supabase } from "@/lib/supabase";
import Location from "expo-location";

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

export async function getLocationById(id: string) {
  const { data, error } = await supabase
    .from("locations")
    .select("*")
    .eq("id", id);
  if (error) {
    throw error;
  }
  return data;
}

export async function getNearbyLocations() {
  const { latitude, longitude } = await getUserLocation();
  const { data, error } = await supabase
    .rpc("get_nearby_locations", {
      p_user_lat: latitude,
      p_user_lon: longitude,
      p_limit: 10,
      p_max_distance_meters: 100,
    })
    .select("*");
  if (error) {
    throw error;
  }
  return data;
}
