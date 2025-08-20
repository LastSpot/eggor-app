import { Text } from '@/components/ui/text';
import { Location } from '@/types/Location';
import { SearchX } from 'lucide-react-native';
import { useCallback } from 'react';
import { FlatList, SafeAreaView, View } from 'react-native';
import RestaurantDisplaySkeleton from './RestaurantDisplaySkeleton';
import RestaurantModal from './RestaurantModal';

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
		[],
	);

	const Separator = useCallback(() => <View style={{ height: 20 }} />, []);

	const EmptyList = useCallback(
		() => (
			<View className="flex items-center justify-center gap-4 px-8 py-20">
				<SearchX
					size={48}
					color="#9ca3af"
				/>
				<Text className="text-center font-playfair-semibold text-2xl text-gray-500">
					No Locations Found
				</Text>
				<Text className="text-center text-base text-gray-400">
					Update your search to see more locations.
				</Text>
			</View>
		),
		[],
	);

	return (
		<SafeAreaView className="flex-1 bg-white">
			<View className="mt-[70px] flex-1">
				{isLoading ? (
					<View className="mt-4 flex flex-col items-center justify-center gap-5">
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
