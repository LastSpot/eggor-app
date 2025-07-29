import { View, SafeAreaView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Text } from '@/components/ui/text';

export default function RestaurantPage() {
	const { id } = useLocalSearchParams();
	return (
		<SafeAreaView className="flex flex-col flex-1 items-center bg-white">
			<Text className="text-2xl font-playfair-semibold text-black">
				Restaurant Page
			</Text>
			<Text className="text-lg font-playfair-semibold text-black">
				{id}
			</Text>
		</SafeAreaView>
	);
}
