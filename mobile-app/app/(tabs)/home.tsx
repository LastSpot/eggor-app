import { View, SafeAreaView, RefreshControl, ScrollView } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import SearchBar from '@/components/home/SearchBar';
import NearbyRestaurants from '@/components/restaurant/NearbyRestaurants';
import { getNearbyLocations } from '@/services/locations';

export default function Home() {
	const {
		data: nearbyLocations,
		isLoading,
		error,
		refetch,
	} = useQuery({
		queryKey: ['nearbyLocations'],
		queryFn: async () => {
			return await getNearbyLocations(['restaurant']);
		},
	});

	return (
		<SafeAreaView className="flex flex-col flex-1 bg-white">
			<ScrollView
				refreshControl={
					<RefreshControl
						refreshing={isLoading}
						onRefresh={refetch}
						tintColor="#ff2056" // iOS loading wheel color - rose
						colors={['#ff2056', '#e01c4a']} // Android loading wheel colors - rose shades
						progressBackgroundColor="#ff2056" // Android background - light rose
					/>
				}
			>
				<View className="flex flex-col items-center gap-2 bg-white">
					<SearchBar />
					<NearbyRestaurants
						locations={nearbyLocations}
						isLoading={isLoading}
						error={error ? true : false}
					/>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
