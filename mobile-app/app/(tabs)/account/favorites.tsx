import { Skeleton } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import useAuth from '@/hooks/useAuth';
import { getFavorites } from '@/services/favorites';
import { Favorite } from '@/types/Favorite';
import { useQuery } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { Heart } from 'lucide-react-native';
import { useCallback } from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';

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
		}, [refetch]),
	);

	return (
		<SafeAreaView className="flex-1 bg-white">
			<ScrollView>
				<View className="mx-5 mt-2 flex flex-col justify-center">
					{isLoading ? (
						<View className="flex flex-col items-center justify-center gap-5">
							<Skeleton className="mx-4 h-[100px] w-[350px] rounded-lg" />
						</View>
					) : favorites && favorites.length > 0 ? (
						favorites.map((favorite: Favorite) => (
							<View
								key={favorite.location_id}
								className="m-2 flex flex-col rounded-lg border-0 bg-white p-4 shadow-sm"
							>
								<Text>{favorite.locations[0].name}</Text>
							</View>
						))
					) : (
						<View className="mt-10 flex flex-col items-center justify-center gap-5">
							<Heart className="h-10 w-10 text-black" />
							<Text className="text-center font-playfair-semibold text-lg text-black">
								You have not added any favorites yet.
							</Text>
						</View>
					)}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
