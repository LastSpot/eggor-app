import { View, SafeAreaView, RefreshControl } from 'react-native';
import { useCallback, useState, useEffect } from 'react';
import Animated, {
	useAnimatedScrollHandler,
	useSharedValue,
	useAnimatedStyle,
	interpolate,
} from 'react-native-reanimated';
import SearchBar from '@/components/home/SearchBar';
import NearbyRestaurants from '@/components/home/NearbyRestaurants';
import { getNearbyLocations } from '@/services/locations';

export default function Home() {
	const [refreshing, setRefreshing] = useState(false);
	const [nearbyLocations, setNearbyLocations] = useState<any[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const scrollY = useSharedValue(0);

	const fetchNearbyLocations = useCallback(async (isRefresh = false) => {
		try {
			if (!isRefresh) {
				setIsLoading(true);
			}
			const locations = await getNearbyLocations(['restaurant']);
			setNearbyLocations(locations);

			// Add a small delay to ensure smooth animation completion
			if (isRefresh) {
				await new Promise((resolve) => setTimeout(resolve, 500));
			}
		} catch (error) {
			console.error('Error fetching nearby locations:', error);
			// You might want to show a toast or error message here
		} finally {
			if (!isRefresh) {
				setIsLoading(false);
			}
		}
	}, []);

	// Initial load
	useEffect(() => {
		fetchNearbyLocations(false);
	}, [fetchNearbyLocations]);

	const onRefresh = useCallback(async () => {
		try {
			setRefreshing(true);
			await fetchNearbyLocations(true);
		} catch (error) {
			console.error('Error refreshing nearby locations:', error);
		} finally {
			setRefreshing(false);
		}
	}, [fetchNearbyLocations]);

	const scrollHandler = useAnimatedScrollHandler({
		onScroll: (event) => {
			scrollY.value = event.contentOffset.y;
		},
	});

	// Enhanced scroll view style that responds to pull gesture
	const scrollViewStyle = useAnimatedStyle(() => {
		const pullDistance = scrollY.value < 0 ? Math.abs(scrollY.value) : 0;

		// Slight scale effect when pulling
		const scale = interpolate(pullDistance, [0, 100], [1, 1.02], 'clamp');

		return {
			transform: [{ scale }],
		};
	});

	return (
		<SafeAreaView className="flex flex-col flex-1 items-center bg-white">
			<Animated.ScrollView
				style={scrollViewStyle}
				className="flex-1 bg-white w-full"
				contentContainerStyle={{ flexGrow: 1 }}
				onScroll={scrollHandler}
				scrollEventThrottle={16}
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={onRefresh}
						tintColor="#ff2056" // iOS loading wheel color - rose
						colors={['#ff2056', '#e01c4a']} // Android loading wheel colors - rose shades
						progressBackgroundColor="#ffeff3" // Android background - light rose
					/>
				}
			>
				<View className="flex flex-col items-center gap-2">
					<SearchBar />
					<NearbyRestaurants
						locations={nearbyLocations}
						isLoading={isLoading}
					/>
				</View>
			</Animated.ScrollView>
		</SafeAreaView>
	);
}
