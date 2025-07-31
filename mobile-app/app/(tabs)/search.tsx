import { View, SafeAreaView } from 'react-native';
import { Text } from '@/components/ui/text';
import SearchBar from '@/components/search/SearchBar';
import Map from '@/components/search/Map';

export default function Search() {
	return (
		<View className="flex-1">
			{/* Map takes full screen */}
			<Map />
			<View
				className="absolute top-20 left-0 right-0 z-10"
				pointerEvents="box-none"
			>
				<SearchBar />
			</View>
		</View>
	);
}
