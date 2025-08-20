import {
	View,
	SafeAreaView,
	RefreshControl,
	ScrollView,
	TouchableWithoutFeedback,
	Keyboard,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import SearchBar from '@/components/home/SearchBar';
import NearbyRestaurants from '@/components/restaurant/NearbyRestaurants';
import { getNearbyLocations } from '@/services/locations';
import { useCallback } from 'react';

export default function Home() {
	const {
		data: nearbyLocations,
		isLoading,
		isFetching,
		error,
		refetch,
	} = useQuery({
		queryKey: ['nearbyLocations'],
		queryFn: () => getNearbyLocations(['restaurant']),
		staleTime: 0,
	});

	const onRefresh = useCallback(() => {
		refetch();
	}, [refetch]);

	return (
		<TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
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
							locations={nearbyLocations || []}
							isLoading={isFetching}
							error={error ? true : false}
						/>
					</View>
				</ScrollView>
			</SafeAreaView>
		</TouchableWithoutFeedback>
	);
}
