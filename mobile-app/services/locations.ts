import { supabase } from '@/lib/supabase';
import * as Location from 'expo-location';
import type { Location as AppLocation, ImageRef } from '@/types/Location';

async function getUserLocation() {
	const { status } = await Location.requestForegroundPermissionsAsync();
	if (status !== 'granted') {
		return {
			latitude: null,
			longitude: null,
		};
	}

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
		console.error('Error getting user location:', error);
		return {
			latitude: null,
			longitude: null,
		};
	}
}

export async function getNearbyLocations(
	categories: string[]
): Promise<AppLocation[]> {
	const { latitude, longitude } = await getUserLocation();

	if (!latitude || !longitude) {
		return [];
	}

	const { data, error } = await supabase.rpc('get_nearby_locations', {
		p_lat: latitude,
		p_lon: longitude,
		p_limit: 25,
		p_radius: 800, // Adjust for max distance, 1600m = 1.6km = 1 mile
		p_categories: categories,
	});

	if (error) {
		throw error;
	}

	if (!data || data.length === 0) {
		return [];
	}

	return data as AppLocation[];
}

export async function searchLocations(query: string): Promise<AppLocation[]> {
	const { data, error } = await supabase.rpc('search_locations', {
		p_query: query,
		p_similarity_threshold: 0.2,
	});
	if (error) {
		console.error('Search locations error:', error);
		throw error;
	}
	return (data ?? []) as AppLocation[];
}

export async function getLocationImages(
	food_images: ImageRef[],
	atmosphere_images: ImageRef[]
): Promise<{ food_urls: string[]; atmosphere_urls: string[] }> {
	const food_images_urls = await Promise.all(
		food_images.map(async (image) => {
			const { data } = supabase.storage
				.from('food-images')
				.getPublicUrl(image.path);
			return data.publicUrl;
		})
	);

	const atmosphere_images_urls = await Promise.all(
		atmosphere_images.map(async (image) => {
			const { data } = supabase.storage
				.from('atmosphere-images')
				.getPublicUrl(image.path);
			return data.publicUrl;
		})
	);

	return {
		food_urls: food_images_urls,
		atmosphere_urls: atmosphere_images_urls,
	};
}
