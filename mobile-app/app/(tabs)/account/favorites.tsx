import { View, SafeAreaView, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { useQuery } from '@tanstack/react-query';
import { getFavorites } from '@/services/favorites';
import { formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { Heart } from 'lucide-react-native';
import useAuth from '@/hooks/useAuth';
import { Favorite } from '@/types/Favorite';

export default function Favorites() {
	const { user } = useAuth();
	const {
		data: favorites,
		isLoading,
		refetch,
	} = useQuery({
		queryKey: ['favorites'],
		queryFn: async () => {
			return getFavorites(user?.id ?? '');
		},
		enabled: !!user?.id,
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
						favorites.map((favorite: Favorite) => (
							<View
								key={favorite.location_id}
								className="flex flex-col border-0 shadow-sm bg-white rounded-lg p-4 m-2"
							>
								<Text>{favorite.locations[0].name}</Text>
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
