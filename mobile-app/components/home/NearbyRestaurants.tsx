import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import RestaurantDisplayCard from '../restaurant/RestaurantDisplayCard';

interface NearbyRestaurantsProps {
	locations: any[];
	isLoading: boolean;
}

export default function NearbyRestaurants({
	locations,
	isLoading,
}: NearbyRestaurantsProps) {
	if (isLoading) {
		return (
			<View className="flex flex-col border-t-1 w-full px-4">
				<Text className="text-2xl font-playfair-semibold text-black mt-4">
					Nearby Restaurants
				</Text>
				<View className="flex flex-col gap-5 mt-4">
					<Text className="text-gray-500 text-center">
						Loading nearby restaurants...
					</Text>
				</View>
			</View>
		);
	}

	return (
		<View className="flex flex-col border-t-1 w-full px-4">
			<Text className="text-2xl font-playfair-semibold text-black mt-4">
				Nearby Restaurants
			</Text>
			<View className="flex flex-col gap-5 mt-4">
				{locations.map((restaurant) => (
					<RestaurantDisplayCard
						key={restaurant.id}
						restaurant={restaurant}
					/>
				))}
			</View>
		</View>
	);
}
