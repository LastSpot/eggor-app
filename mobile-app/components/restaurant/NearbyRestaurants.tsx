import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import RestaurantDisplaySkeleton from './RestaurantDisplaySkeleton';
import RestaurantModal from './RestaurantModal';

interface NearbyRestaurantsProps {
	locations: any[];
	isLoading: boolean;
}

export default function NearbyRestaurants({
	locations,
	isLoading,
}: NearbyRestaurantsProps) {
	return (
		<View className="flex flex-col border-t-1 w-full px-4 bg-white">
			<Text className="text-2xl font-playfair-semibold text-black mt-4">
				Nearby Restaurants
			</Text>
			{isLoading ? (
				<View className="flex flex-col gap-5 mt-4">
					<RestaurantDisplaySkeleton />
					<RestaurantDisplaySkeleton />
				</View>
			) : (
				<View className="flex flex-col gap-5 mt-4 bg-white">
					{locations.map((restaurant) => (
						<RestaurantModal
							restaurant={restaurant}
							key={restaurant.id}
						/>
					))}
				</View>
			)}
		</View>
	);
}
