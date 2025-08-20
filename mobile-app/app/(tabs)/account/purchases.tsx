import { Skeleton } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { formatDate } from '@/lib/utils';
import { getTransactions } from '@/services/transactions';
import { useQuery } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { ShoppingBag } from 'lucide-react-native';
import { useCallback } from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';

type Transaction = {
	id: string;
	created_at: string;
	amount: number;
	authorized_date: string;
	posted_date: string;
	location_name: string;
	locations: {
		address: string;
	};
};

export default function Purchases() {
	const {
		data: purchases,
		isLoading,
		refetch,
	} = useQuery<Transaction[]>({
		queryKey: ['purchases'],
		queryFn: async () => {
			return getTransactions();
		},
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
					) : purchases && purchases.length > 0 ? (
						purchases.map((purchase) => (
							<View
								key={purchase.id}
								className="m-2 flex flex-col rounded-lg border-0 bg-white p-4 shadow-sm"
							>
								<Text className="text-sm text-black">
									{formatDate(purchase.created_at)}
								</Text>
								<View className="flex flex-row items-center justify-between">
									<View className="flex flex-col">
										<Text className="font-playfair-semibold text-lg text-black">
											{purchase.location_name}
										</Text>
										<Text className="text-sm text-black">
											{purchase.locations.address}
										</Text>
									</View>
									<View className="flex flex-col items-end">
										<Text className="text-lg font-semibold text-black">
											${purchase.amount.toFixed(2)}
										</Text>
									</View>
								</View>
							</View>
						))
					) : (
						<View className="mt-10 flex flex-col items-center justify-center gap-5">
							<ShoppingBag className="h-10 w-10 text-black" />
							<Text className="text-center font-playfair-semibold text-lg text-black">
								You have not made any purchases yet.
							</Text>
						</View>
					)}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
