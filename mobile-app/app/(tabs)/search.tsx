import { View, SafeAreaView } from 'react-native';
import { Text } from '@/components/ui/text';
import SearchBar from '@/components/search/SearchBar';

export default function Search() {
	return (
		<SafeAreaView className="flex flex-col flex-1 items-center bg-white">
			<SearchBar />
		</SafeAreaView>
	);
}
