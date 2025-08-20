import { View, FlatList, SafeAreaView } from 'react-native';
import { useCallback } from 'react';
import RestaurantDisplaySkeleton from './RestaurantDisplaySkeleton';
import RestaurantModal from './RestaurantModal';
import { Location } from '@/types/Location';
import { SearchX } from 'lucide-react-native';
import { Text } from '@/components/ui/text';

export default function RestaurantList({
	restaurants,
	isLoading,
}: {
	restaurants: Location[];
	isLoading: boolean;
}) {
	const keyExtractor = useCallback((item: Location) => String(item.id), []);

	const renderItem = useCallback(
		({ item }: { item: Location }) => <RestaurantModal restaurant={item} />,
		[]
	);

	const Separator = useCallback(() => <View style={{ height: 20 }} />, []);

	const EmptyList = useCallback(
		() => (
			<View className="flex items-center justify-center py-20 px-8 gap-4">
				<SearchX size={48} color="#9ca3af" />
				<Text className="text-2xl font-playfair-semibold text-gray-500 text-center">
					No Locations Found
				</Text>
				<Text className="text-base text-gray-400 text-center">
					Update your search to see more locations.
				</Text>
			</View>
		),
		[]
	);

	return (
		<SafeAreaView className="flex-1 bg-white">
			<View className="flex-1 mt-[70px]">
				{isLoading ? (
					<View className="flex flex-col gap-5 mt-4 items-center justify-center">
						<RestaurantDisplaySkeleton />
						<RestaurantDisplaySkeleton />
					</View>
				) : (
					<FlatList
						data={restaurants}
						keyExtractor={keyExtractor}
						renderItem={renderItem}
						ItemSeparatorComponent={Separator}
						ListEmptyComponent={EmptyList}
						contentContainerStyle={{
							paddingHorizontal: 16,
							paddingTop: 16,
							paddingBottom: 32,
						}}
						showsVerticalScrollIndicator={false}
						initialNumToRender={6}
						maxToRenderPerBatch={10}
						windowSize={5}
						removeClippedSubviews
					/>
				)}
			</View>
		</SafeAreaView>
	);
}
