import { supabase } from '@/lib/supabase';
import * as Location from 'expo-location';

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

export async function getLocations() {
	const { data, error } = await supabase.from('locations').select('*');
	if (error) {
		throw error;
	}
	return data;
}

export async function getNearbyLocations(categories: string[]) {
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

	return data;
}

export async function searchLocations(query: string) {
	const { data, error } = await supabase.rpc('search_locations', {
		p_query: query,
		p_similarity_threshold: 0.2,
	});
	if (error) {
		console.error('Search locations error:', error);
		throw error;
	}
	return data;
}

export async function checkIn() {
	const diningTypes = [
		'restaurant', // General restaurants
		'cafe', // Cafes, coffee shops
		'bakery', // Bakeries
	];

	const locationTypes = diningTypes;

	const { latitude, longitude } = await getUserLocation();

	const { data, error } = await supabase.functions.invoke(
		'google-places-nearby',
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
		console.error('Error in checkIn:', error);
		throw error;
	}
	return data.results;
}

export async function reverseGeocode() {
	const { latitude, longitude } = await getUserLocation();
	const { data, error } = await supabase.functions.invoke('reverse-geocode', {
		method: 'POST',
		body: JSON.stringify({
			latitude: latitude,
			longitude: longitude,
		}),
	});
	if (error) {
		console.error('Error in reverseGeocode:', error);
		throw error;
	}
	return data.address;
}
