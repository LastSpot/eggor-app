import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { useEffect, useState } from 'react';
import { getNearbyLocations } from '@/services/locations';
import RestaurantDisplayCard from '../restaurant/RestaurantDisplayCard';

export default function NearbyRestaurants() {
	const [nearbyLocations, setNearbyLocations] = useState<any[]>([]);

	useEffect(() => {
		const fetchNearbyLocations = async () => {
			const locations = await getNearbyLocations(['restaurant']);
			setNearbyLocations(locations);
		};
		fetchNearbyLocations();
	}, []);

	return (
		<View className="flex flex-col border-t-1 w-full px-4">
			<Text className="text-2xl font-playfair-semibold text-black mt-4">
				Nearby Restaurants
			</Text>
			<View className="flex flex-col gap-1 mt-4">
				{nearbyLocations.map((restaurant) => (
					<RestaurantDisplayCard
						key={restaurant.id}
						restaurant={restaurant}
					/>
				))}
			</View>
		</View>
	);
}
