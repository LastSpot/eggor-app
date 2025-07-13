"use server";

import { createClient } from "@/lib/supabase/server";
import { Location, DisplayLocation } from "@/types/Location";

export async function getLocations(locationLimit?: number) {
  const supabase = await createClient();
  const { data, error } = locationLimit
    ? await supabase
        .from("locations")
        .select("*")
        .order("cashback_rate", { ascending: false })
        .limit(locationLimit)
    : await supabase
        .from("locations")
        .select("*")
        .order("cashback_rate", { ascending: false });
  if (error) {
    console.error(error);
    return [];
  }
  return data;
}

export async function getLocationById(id: number) {
  try {
    const supabase = await createClient();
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
      id: data.id,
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

export async function searchLocations(query: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("search_locations", {
    p_search_term: query,
    p_similarity_threshold: 0.3,
  });
  if (error) {
    throw error;
  }

  // Map database response to DisplayLocation type (only id, name, address)
  const mappedLocations: DisplayLocation[] = data.map((location: Location) => ({
    id: location.id,
    name: location.name,
    address: location.address,
    location_type: location.type,
    location_tags: location.tags,
    logo_url: location.logo_url,
    cashback_rate: location.cashback_rate,
  }));

  return mappedLocations;
}

export async function getNearbyLocations() {
  try {
    const supabase = await createClient();
    // const { latitude, longitude } = await getUserLocation();
    const { latitude, longitude } = {
      latitude: 37.774929,
      longitude: -122.419416,
    };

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
    const mappedLocations: DisplayLocation[] = data.map(
      (location: Location) => ({
        id: location.id,
        name: location.name,
        address: location.address,
        location_type: location.type,
        location_tags: location.tags,
        logo_url: location.logo_url,
        cashback_rate: location.cashback_rate,
      })
    );
    return mappedLocations;
  } catch (error) {
    throw error;
  }
}
