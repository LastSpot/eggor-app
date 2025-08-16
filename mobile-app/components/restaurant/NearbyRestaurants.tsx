import { View, AppState, AppStateStatus } from 'react-native';
import { Text } from '@/components/ui/text';
import RestaurantDisplaySkeleton from './RestaurantDisplaySkeleton';
import RestaurantModal from './RestaurantModal';
import { SearchX } from 'lucide-react-native';
import * as ExpoLocation from 'expo-location';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { Location } from '@/types/Location';

interface NearbyRestaurantsProps {
	locations: Location[];
	isLoading: boolean;
	error: boolean;
}

export default function NearbyRestaurants({
	locations,
	isLoading,
	error,
}: NearbyRestaurantsProps) {
	const { data: locationPermission, refetch } = useQuery({
		queryKey: ['locationPermission'],
		queryFn: async () => {
			const { status } =
				await ExpoLocation.requestForegroundPermissionsAsync();
			return status === 'granted';
		},
	});

	useEffect(() => {
		const handleAppStateChange = (nextState: AppStateStatus) => {
			if (nextState === 'active') {
				refetch();
			}
		};

		const subscription = AppState.addEventListener(
			'change',
			handleAppStateChange
		);
		return () => {
			subscription.remove();
		};
	}, [refetch]);

	return (
		<View className="flex flex-col border-t-1 w-full px-4 bg-white">
			<Text className="text-2xl font-playfair-semibold text-black mt-4">
				Nearby Restaurants
			</Text>
			{isLoading ? (
				<View className="flex flex-col gap-5 mt-4 items-center justify-center">
					<RestaurantDisplaySkeleton />
					<RestaurantDisplaySkeleton />
				</View>
			) : locations.length > 0 ? (
				<View className="flex flex-col gap-5 mt-4 bg-white">
					{locations.map((restaurant, index) => (
						<RestaurantModal restaurant={restaurant} key={index} />
					))}
				</View>
			) : (
				<View className="flex items-center justify-center py-20 px-8 gap-4">
					<SearchX size={48} color="#9ca3af" />
					<Text className="text-2xl font-playfair-semibold text-gray-500 text-center">
						No Restaurants Found Nearby
					</Text>
					<Text className="text-base text-gray-400 text-center">
						{error
							? 'There seems to be an error fetching nearby restaurants. Please check back later!'
							: locationPermission
							? 'There are currently no partner restaurants in your area. Please check back later!'
							: 'Please enable location services to see nearby restaurants.'}
					</Text>
				</View>
			)}
		</View>
	);
}
