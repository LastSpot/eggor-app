import Map from '@/components/map/Map';
import RestaurantList from '@/components/restaurant/RestaurantList';
import SearchBar from '@/components/search/SearchBar';
import { searchLocations } from '@/services/locations';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router/build/hooks';
import { LayoutList, Map as MapIcon } from 'lucide-react-native';
import { useState } from 'react';
import { Keyboard, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

export default function Search() {
	const [displayMap, setDisplayMap] = useState(true);
	const { query } = useLocalSearchParams();

	const { data: locations, isFetching } = useQuery({
		queryKey: ['locations', query],
		queryFn: () => searchLocations(query ? (query as string) : ''),
		staleTime: 60000,
	});

	return (
		<TouchableWithoutFeedback
			onPress={Keyboard.dismiss}
			accessible={false}
		>
			<View className='flex-1'>
				{/* Keep map mounted at all times to avoid re-initialization */}
				<Map locations={locations || []} />

				{/* Overlay the list only when needed */}
				{!displayMap && (
					<View className='absolute bottom-0 left-0 right-0 top-0'>
						<RestaurantList
							locations={locations || []}
							isLoading={isFetching}
						/>
					</View>
				)}
				<View
					className='absolute left-0 right-0 top-20 z-10'
					pointerEvents='box-none'
				>
					<SearchBar />
				</View>
				<View
					className='absolute bottom-5 left-5 z-10 items-center justify-center shadow-sm'
					pointerEvents='box-none'
				>
					<TouchableOpacity
						className='rounded-xl bg-white p-4'
						onPress={() => setDisplayMap(!displayMap)}
					>
						{displayMap ? (
							<MapIcon
								size={20}
								color='black'
							/>
						) : (
							<LayoutList
								size={20}
								color='black'
							/>
						)}
					</TouchableOpacity>
				</View>
			</View>
		</TouchableWithoutFeedback>
	);
}
