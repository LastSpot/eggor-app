import { View, SafeAreaView, RefreshControl } from 'react-native';
import { useCallback, useState } from 'react';
import Animated, {
	useAnimatedScrollHandler,
	useSharedValue,
	useAnimatedStyle,
	interpolate,
} from 'react-native-reanimated';
import SearchBar from '@/components/home/SearchBar';
import NearbyRestaurants from '@/components/home/NearbyRestaurants';

export default function Home() {
	const [refreshing, setRefreshing] = useState(false);
	const scrollY = useSharedValue(0);

	const onRefresh = useCallback(() => {
		setRefreshing(true);
		// Your refresh logic here
		setTimeout(() => {
			setRefreshing(false);
		}, 2000);
	}, []);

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
					<NearbyRestaurants />
				</View>
			</Animated.ScrollView>
		</SafeAreaView>
	);
}
