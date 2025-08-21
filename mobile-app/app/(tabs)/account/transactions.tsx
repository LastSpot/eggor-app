import { Skeleton } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { formatAddress, formatCurrency, formatDate } from '@/lib/utils';
import { getTransactions } from '@/services/transactions';
import { Transaction } from '@/types/Transaction';
import { useQuery } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { ShoppingBag } from 'lucide-react-native';
import { useCallback } from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';

export default function Transactions() {
	const {
		data: transactions,
		isLoading,
		refetch,
	} = useQuery<Transaction[]>({
		queryKey: ['transactions'],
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
		<SafeAreaView className='flex-1 bg-white'>
			<ScrollView>
				<View className='mx-5 mt-2 flex flex-col justify-center'>
					{isLoading ? (
						<View className='flex flex-col items-center justify-center gap-5'>
							<Skeleton className='mx-4 h-[100px] w-[350px] rounded-lg' />
						</View>
					) : transactions && transactions.length > 0 ? (
						transactions.map((transaction) => {
							const isWithdrawal =
								transaction.amount < 0 || transaction.location_name === '';

							return (
								<View
									key={transaction.id}
									className='m-2 flex flex-col rounded-lg border-0 bg-white p-4 shadow-sm'
								>
									<View className='flex flex-row items-start justify-between gap-2'>
										<View className='flex-1 pr-3'>
											<Text
												className='font-playfair-semibold text-lg text-black'
												numberOfLines={1}
											>
												{isWithdrawal
													? 'Balance Payout'
													: transaction.location_name}
											</Text>
											{!isWithdrawal && (
												<Text
													className='mb-2 text-xs text-black opacity-60'
													numberOfLines={2}
												>
													{formatAddress(
														transaction.street_address,
														transaction.city,
														transaction.state,
														transaction.zipcode,
													)}
												</Text>
											)}
											<Text className='mt-0.5 text-xs text-black opacity-60'>
												{formatDate(transaction.created_at)}
											</Text>
										</View>
										<View className='flex flex-col items-end'>
											{isWithdrawal ? (
												<Text className='text-lg font-semibold text-red-500'>
													{formatCurrency(transaction.amount)}
												</Text>
											) : (
												<>
													<Text className='text-lg font-semibold text-black'>
														{formatCurrency(transaction.amount)}
													</Text>
													{transaction.cashback_amount > 0 ? (
														<Text className='text-xs font-semibold text-green-600'>
															{`+${formatCurrency(transaction.cashback_amount)}`}
														</Text>
													) : null}
												</>
											)}
										</View>
									</View>
								</View>
							);
						})
					) : (
						<View className='mt-10 flex flex-col items-center justify-center gap-5'>
							<ShoppingBag className='h-10 w-10 text-black' />
							<Text className='text-center font-playfair-semibold text-lg text-black'>
								You have not made any purchases yet.
							</Text>
						</View>
					)}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
