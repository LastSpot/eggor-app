import { supabase } from "@/lib/supabase";
import * as Location from "expo-location";
import { DisplayLocation } from "@/types/Location";

async function getUserLocation() {
  try {
    const userLocation = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    // console.log("User location:", userLocation);
    return {
      latitude: userLocation.coords.latitude,
      longitude: userLocation.coords.longitude,
    };
  } catch (error) {
    console.error("❌ Error getting user location:", error);
    throw error;
  }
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
      throw new Error("Location not found");
    }

    // Map to DisplayLocation type
    return {
      id: data.id.toString(),
      name: data.name,
      address: data.address,
      location_type: data.type,
      location_tags: data.tags,
      logo_url: data.logo_url,
      cashback_rate: data.cashback_rate,
    };
  } catch (error) {
    console.error("Error in getLocationById:", error);
    throw error;
  }
}

export async function getNearbyLocations(): Promise<DisplayLocation[]> {
  // const start = performance.now();
  try {
    const { latitude, longitude } = await getUserLocation();

    const locationTypes = ["restaurant", "bakery", "cafe"];

    const { data, error } = await supabase.rpc("get_nearby_locations_v2", {
      p_user_lat: latitude,
      p_user_lon: longitude,
      p_limit: 25,
      p_max_distance_meters: 1600, // Adjust for max distance, 1000m = 1km
      p_types: locationTypes,
    });

    if (error) {
      console.error("getNearbyLocations error:", error);
      console.error("Network error details:", {
        message: error.message,
        stack: error.stack,
        name: error.name,
      });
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
      location_type: location.type,
      location_tags: location.tags,
      logo_url: location.logo_url,
      cashback_rate: location.cashback_rate,
    }));

    // console.log("Time to map nearby locations:", performance.now() - start);

    return mappedLocations;
  } catch (error) {
    console.error("Error in getNearbyLocations:", error);
    throw error;
  }
}

export async function searchLocations(query: string) {
  // const start = performance.now();

  const { data, error } = await supabase.rpc("search_locations", {
    p_search_term: query,
    p_similarity_threshold: 0.3,
  });
  if (error) {
    console.error("Search locations error:", error);
    throw error;
  }

  // Map database response to DisplayLocation type (only id, name, address)
  const mappedLocations: DisplayLocation[] = data.map((location: any) => ({
    id: location.id.toString(),
    name: location.name,
    address: location.address,
    location_type: location.type,
    location_tags: location.tags,
    logo_url: location.logo_url,
    cashback_rate: location.cashback_rate,
  }));

  return mappedLocations;
}

export async function checkIn() {
  const diningTypes = [
    "restaurant", // General restaurants
    "cafe", // Cafes, coffee shops
    "bakery", // Bakeries
  ];

  const locationTypes = diningTypes;

  const { latitude, longitude } = await getUserLocation();

  const { data, error } = await supabase.functions.invoke(
    "google-places-nearby",
    {
      body: JSON.stringify({
        latitude: latitude,
        longitude: longitude,
        radius: 50,
        types: locationTypes,
      }),
    }
  );
  if (error) {
    console.error("Error in checkIn:", error);
    throw error;
  }
  return data.results;
}

export async function reverseGeocode() {
  const { latitude, longitude } = await getUserLocation();
  const { data, error } = await supabase.functions.invoke("reverse-geocode", {
    method: "POST",
    body: JSON.stringify({
      latitude: latitude,
      longitude: longitude,
    }),
  });
  if (error) {
    console.error("Error in reverseGeocode:", error);
    throw error;
  }
  return data.address;
}
