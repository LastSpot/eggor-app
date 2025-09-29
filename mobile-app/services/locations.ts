import { supabase } from '@/lib/supabase';
import type { Location as AppLocation, ImageRef } from '@/types/Location';
import * as Location from 'expo-location';

async function getUserLocation() {
	// Do not prompt here; just read current permission state so the data query resolves quickly
	const { status } = await Location.getForegroundPermissionsAsync();
	if (status !== Location.PermissionStatus.GRANTED) {
		return {
			latitude: null,
			longitude: null,
		};
	}

	try {
		const userLocation = await Location.getCurrentPositionAsync({
			accuracy: Location.Accuracy.Balanced,
		});
		return {
			latitude: userLocation.coords.latitude,
			longitude: userLocation.coords.longitude,
		};
	} catch {
		return {
			latitude: null,
			longitude: null,
		};
	}
}

export async function getNearbyLocations(categories: string[]): Promise<AppLocation[]> {
	const { latitude, longitude } = await getUserLocation();

	if (!latitude || !longitude) {
		return [];
	}

	const { data, error } = await supabase.rpc('get_nearby_locations', {
		p_lat: latitude,
		p_lon: longitude,
		p_limit: 25,
		p_radius: 1000, // Adjust for max distance, 1600m = 1.6km = 1 mile
		p_categories: categories,
	});

	if (error) {
		throw new Error('Get nearby locations error');
	}

	if (!data || data.length === 0) {
		return [];
	}

	return data as AppLocation[];
}

export const getLocations = async (): Promise<AppLocation[]> => {
	const { data, error } = await supabase.from('locations').select('*').eq('status', 'active');
	if (error) {
		throw new Error('Get preview locations error');
	}
	return data as AppLocation[];
};

export async function searchLocations(query: string): Promise<AppLocation[]> {
	const { data, error } = await supabase.rpc('search_locations', {
		p_query: query,
		p_similarity_threshold: 0.2,
	});
	if (error) {
		throw new Error('Search locations error');
	}
	return (data ?? []) as AppLocation[];
}

export async function getLocationImages(
	food_images: ImageRef[],
	atmosphere_images: ImageRef[],
): Promise<{ food_urls: string[]; atmosphere_urls: string[] }> {
	const food_images_urls = await Promise.all(
		food_images.map(async (image) => {
			const { data } = supabase.storage.from('food-images').getPublicUrl(image.path);
			return data.publicUrl;
		}),
	);

	const atmosphere_images_urls = await Promise.all(
		atmosphere_images.map(async (image) => {
			const { data } = supabase.storage.from('atmosphere-images').getPublicUrl(image.path);
			return data.publicUrl;
		}),
	);

	return {
		food_urls: food_images_urls,
		atmosphere_urls: atmosphere_images_urls,
	};
}
