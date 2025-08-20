import RestaurantDisplaySkeleton from '@/components/restaurant/RestaurantDisplaySkeleton';
import RestaurantModal from '@/components/restaurant/RestaurantModal';
import { Text } from '@/components/ui/text';
import useAuth from '@/hooks/useAuth';
import { getFavorites } from '@/services/favorites';
import { Favorite } from '@/types/Favorite';
import { useQuery } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { Heart } from 'lucide-react-native';
import { useCallback, useMemo } from 'react';
import { FlatList, SafeAreaView, View } from 'react-native';

export default function Favorites() {
	const { user } = useAuth();
	const {
		data: favorites,
		isFetching,
		refetch,
	} = useQuery<Favorite[]>({
		queryKey: ['favorites', user?.id],
		queryFn: async () => {
			return getFavorites(user?.id ?? '');
		},
		enabled: !!user?.id,
	});

	useFocusEffect(
		useCallback(() => {
			refetch();
		}, [refetch]),
	);

	const locations = useMemo(
		() => (favorites ?? []).map((f: Favorite) => f.locations),
		[favorites],
	);

	const keyExtractor = useCallback((item: Favorite['locations']) => String(item.id), []);

	const renderItem = useCallback(
		({ item }: { item: Favorite['locations'] }) => <RestaurantModal restaurant={item} />,
		[],
	);

	const Separator = useCallback(() => <View style={{ height: 20 }} />, []);

	const EmptyList = useCallback(
		() => (
			<View className='mt-6 flex flex-col items-center justify-center gap-5'>
				<Heart
					size={24}
					color='black'
				/>
				<Text className='text-center font-playfair-semibold text-lg text-black'>
					You have not added any favorites yet.
				</Text>
			</View>
		),
		[],
	);

	return (
		<SafeAreaView className='flex-1 bg-white'>
			<View className='mt-2 flex-1'>
				{isFetching ? (
					<View className='mt-4 flex flex-col items-center justify-center gap-5'>
						<RestaurantDisplaySkeleton />
						<RestaurantDisplaySkeleton />
					</View>
				) : (
					<FlatList
						data={locations}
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
