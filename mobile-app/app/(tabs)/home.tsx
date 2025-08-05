import { View, SafeAreaView, RefreshControl, ScrollView } from 'react-native';
import { useCallback, useState, useEffect } from 'react';
import SearchBar from '@/components/home/SearchBar';
import NearbyRestaurants from '@/components/restaurant/NearbyRestaurants';
import { getNearbyLocations } from '@/services/locations';

export default function Home() {
	const [nearbyLocations, setNearbyLocations] = useState<any[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<boolean | null>(false);

	const fetchNearbyLocations = useCallback(async () => {
		try {
			setIsLoading(true);
			const locations = await getNearbyLocations(['restaurant']);
			// await new Promise((resolve) => setTimeout(resolve, 5000));
			setNearbyLocations(locations);
		} catch (error) {
			// console.error('Error fetching nearby locations:', error);
			setError(true);
			// You might want to show a toast or error message here
		} finally {
			setIsLoading(false);
		}
	}, []);

	// Initial load
	useEffect(() => {
		fetchNearbyLocations();
	}, [fetchNearbyLocations]);

	const onRefresh = useCallback(async () => {
		try {
			setIsLoading(true);
			await fetchNearbyLocations();
		} catch (error) {
			console.error('Error refreshing nearby locations:', error);
		} finally {
			setIsLoading(false);
		}
	}, [fetchNearbyLocations]);

	return (
		<SafeAreaView className="flex flex-col flex-1 bg-white">
			<ScrollView
				refreshControl={
					<RefreshControl
						refreshing={isLoading}
						onRefresh={onRefresh}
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
						error={error ?? false}
					/>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
