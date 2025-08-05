import { View, SafeAreaView, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { useQuery } from '@tanstack/react-query';
import { getPurchases } from '@/services/purchases';
import { formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { ShoppingBag } from 'lucide-react-native';

type PastPurchase = {
	id: string;
	created_at: string;
	locations: {
		name: string;
		address: string;
	};
	amount: number;
};

export default function Purchases() {
	const {
		data: purchases,
		isLoading,
		refetch,
	} = useQuery<PastPurchase[]>({
		queryKey: ['purchases'],
		queryFn: async () => {
			return getPurchases();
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
					) : purchases && purchases.length > 0 ? (
						purchases.map((purchase) => (
							<View
								key={purchase.id}
								className="flex flex-col border-0 shadow-sm bg-white rounded-lg p-4 m-2"
							>
								<Text className="text-black text-sm">
									{formatDate(purchase.created_at)}
								</Text>
								<Text className="text-black text-lg font-playfair-semibold">
									{purchase.locations.name}
								</Text>
								<Text className="text-black text-sm">
									{purchase.locations.address}
								</Text>
							</View>
						))
					) : (
						<View className="flex flex-col items-center justify-center mt-10 gap-5">
							<ShoppingBag className="w-10 h-10 text-black" />
							<Text className="text-black text-lg font-playfair-semibold text-center">
								You have not made any purchases yet.
							</Text>
						</View>
					)}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
