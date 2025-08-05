import { View, TouchableOpacity } from 'react-native';
import SearchBar from '@/components/search/SearchBar';
import Map from '@/components/map/Map';
import { useEffect, useState } from 'react';
import { Map as MapIcon, LayoutList } from 'lucide-react-native';
import { searchLocations } from '@/services/locations';
import { useLocalSearchParams } from 'expo-router/build/hooks';
import RestaurantList from '@/components/restaurant/RestaurantList';
import { devEnv } from '@/lib/utils';

export default function Search() {
	const [displayMap, setDisplayMap] = useState(true);
	const [locations, setLocations] = useState<any[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const { query } = useLocalSearchParams();

	useEffect(() => {
		const fetchLocations = async () => {
			try {
				setIsLoading(true);
				const data = await searchLocations(
					query ? (query as string) : ''
				);
				setLocations(data);
			} catch (error) {
				// TODO: Handle error
				if (devEnv()) {
					console.error('Error searching locations:', error);
				}
			} finally {
				setIsLoading(false);
			}
		};
		fetchLocations();
	}, [query]);

	return (
		<View className="flex-1">
			{/* Keep map mounted at all times to avoid re-initialization */}
			<Map locations={locations} />

			{/* Overlay the list only when needed */}
			{!displayMap && (
				<View className="absolute top-0 left-0 right-0 bottom-0">
					<RestaurantList
						restaurants={locations}
						isLoading={isLoading}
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
	);
}
