import {
	View,
	TouchableOpacity,
	TouchableWithoutFeedback,
	Keyboard,
} from 'react-native';
import SearchBar from '@/components/search/SearchBar';
import Map from '@/components/map/Map';
import { useState } from 'react';
import { Map as MapIcon, LayoutList } from 'lucide-react-native';
import { searchLocations } from '@/services/locations';
import { useLocalSearchParams } from 'expo-router/build/hooks';
import RestaurantList from '@/components/restaurant/RestaurantList';
import { useQuery } from '@tanstack/react-query';

export default function Search() {
	const [displayMap, setDisplayMap] = useState(true);
	const { query } = useLocalSearchParams();

	const { data: locations, isFetching } = useQuery({
		queryKey: ['locations', query],
		queryFn: () => searchLocations(query ? (query as string) : ''),
	});

	return (
		<TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
			<View className="flex-1">
				{/* Keep map mounted at all times to avoid re-initialization */}
				<Map locations={locations || []} />

				{/* Overlay the list only when needed */}
				{!displayMap && (
					<View className="absolute top-0 left-0 right-0 bottom-0">
						<RestaurantList
							restaurants={locations || []}
							isLoading={isFetching}
						/>
					</View>
				)}
				<View
					className="absolute top-20 left-0 right-0 z-10"
					pointerEvents="box-none"
				>
					<SearchBar />
				</View>
				<View
					className="absolute bottom-5 left-5 z-10 items-center justify-center shadow-sm"
					pointerEvents="box-none"
				>
					<TouchableOpacity
						className="bg-white rounded-xl p-4"
						onPress={() => setDisplayMap(!displayMap)}
					>
						{displayMap ? (
							<MapIcon size={20} color="black" />
						) : (
							<LayoutList size={20} color="black" />
						)}
					</TouchableOpacity>
				</View>
			</View>
		</TouchableWithoutFeedback>
	);
}
