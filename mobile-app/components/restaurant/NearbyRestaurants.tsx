import { Text } from '@/components/ui/text';
import { Location } from '@/types/Location';
import { useQuery } from '@tanstack/react-query';
import * as ExpoLocation from 'expo-location';
import { SearchX } from 'lucide-react-native';
import { useEffect } from 'react';
import { AppState, AppStateStatus, View } from 'react-native';
import RestaurantDisplaySkeleton from './RestaurantDisplaySkeleton';
import RestaurantModal from './RestaurantModal';

interface NearbyRestaurantsProps {
	locations: Location[];
	isLoading: boolean;
	error: boolean;
}

export default function NearbyRestaurants({ locations, isLoading, error }: NearbyRestaurantsProps) {
	const { data: locationPermission, refetch } = useQuery({
		queryKey: ['locationPermission'],
		queryFn: async () => {
			const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
			return status === 'granted';
		},
	});

	useEffect(() => {
		const handleAppStateChange = (nextState: AppStateStatus) => {
			if (nextState === 'active') {
				refetch();
			}
		};

		const subscription = AppState.addEventListener('change', handleAppStateChange);
		return () => {
			subscription.remove();
		};
	}, [refetch]);

	return (
		<View className='border-t-1 flex w-full flex-col bg-white px-4'>
			<Text className='mt-4 font-playfair-semibold text-2xl text-black'>
				Nearby Restaurants
			</Text>
			{isLoading ? (
				<View className='mt-4 flex flex-col items-center justify-center gap-5'>
					<RestaurantDisplaySkeleton />
					<RestaurantDisplaySkeleton />
				</View>
			) : locations.length > 0 ? (
				<View className='mt-4 flex flex-col gap-5 bg-white'>
					{locations.map((restaurant, index) => (
						<RestaurantModal
							restaurant={restaurant}
							key={index}
						/>
					))}
				</View>
			) : (
				<View className='flex items-center justify-center gap-4 px-8 py-20'>
					<SearchX
						size={48}
						color='#9ca3af'
					/>
					<Text className='text-center font-playfair-semibold text-2xl text-gray-500'>
						No Restaurants Found Nearby
					</Text>
					<Text className='text-center text-base text-gray-400'>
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
