import { View, SafeAreaView, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { useQuery } from '@tanstack/react-query';
import { getFavorites } from '@/services/favorites';
import { formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { Heart } from 'lucide-react-native';

type PastPurchase = {
	id: string;
	created_at: string;
	locations: {
		name: string;
		address: string;
	};
	amount: number;
};

export default function Favorites() {
	const {
		data: favorites,
		isLoading,
		refetch,
	} = useQuery<PastPurchase[]>({
		queryKey: ['favorites'],
		queryFn: async () => {
			return getFavorites();
		},
	});

	useFocusEffect(
		useCallback(() => {
			refetch();
		}, [refetch])
	);

	return (
		<SafeAreaView className="flex-1 bg-white">
			<ScrollView>
				<View className="flex flex-col mx-5 mt-2 justify-center">
					{isLoading ? (
						<View className="flex flex-col items-center justify-center gap-5">
							<Skeleton className="h-[100px] w-[350px] mx-4 rounded-lg" />
						</View>
					) : favorites && favorites.length > 0 ? (
						favorites.map((favorite) => (
							<View
								key={favorite.id}
								className="flex flex-col border-0 shadow-sm bg-white rounded-lg p-4 m-2"
							>
								<Text className="text-black text-sm">
									{formatDate(favorite.created_at)}
								</Text>
								<Text className="text-black text-lg font-playfair-semibold">
									{favorite.locations.name}
								</Text>
								<Text className="text-black text-sm">
									{favorite.locations.address}
								</Text>
							</View>
						))
					) : (
						<View className="flex flex-col items-center justify-center mt-10 gap-5">
							<Heart className="w-10 h-10 text-black" />
							<Text className="text-black text-lg font-playfair-semibold text-center">
								You have not added any favorites yet.
							</Text>
						</View>
					)}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
