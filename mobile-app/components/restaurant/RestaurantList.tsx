import { View, FlatList, SafeAreaView } from 'react-native';
import RestaurantDisplaySkeleton from './RestaurantDisplaySkeleton';
import RestaurantModal from './RestaurantModal';
import { Location } from '@/types/Location';

export default function RestaurantList({
	restaurants,
	isLoading,
}: {
	restaurants: Location[];
	isLoading: boolean;
}) {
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
						keyExtractor={(item) =>
							item.id?.toString() ?? Math.random().toString()
						}
						contentContainerStyle={{
							paddingHorizontal: 16,
							paddingTop: 16,
							paddingBottom: 32,
						}}
						renderItem={({ item }) => (
							<RestaurantModal restaurant={item} />
						)}
						ItemSeparatorComponent={() => (
							<View style={{ height: 20 }} />
						)}
						showsVerticalScrollIndicator={false}
					/>
				)}
			</View>
		</SafeAreaView>
	);
}
