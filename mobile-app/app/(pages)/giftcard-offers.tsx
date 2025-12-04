import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { getGiftcardOffers } from '@/services/fluz';
import type { FluzGiftcardOffer } from '@/types/Fluz';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function GiftcardOffers() {
	const router = useRouter();

	const { merchantName } = useLocalSearchParams();

	const { data, isFetching } = useQuery<FluzGiftcardOffer>({
		queryKey: ['giftcard_offers', merchantName],
		queryFn: () => getGiftcardOffers(merchantName as string),
		staleTime: 60000, // 1 minute
	});

	const [amount, setAmount] = useState('');

	const minStr = data?.stockInfo?.[0]?.minDenomination;
	const maxStr = data?.stockInfo?.[0]?.maxDenomination;
	const min = minStr ? parseFloat(minStr) : undefined;
	const max = maxStr ? parseFloat(maxStr) : undefined;

	const amountValue = parseFloat(amount);
	const isAmountNumber = !Number.isNaN(amountValue);
	const isWithinRange =
		isAmountNumber &&
		(min === undefined || amountValue >= min) &&
		(max === undefined || amountValue <= max);

	const handlePurchase = () => {};

	return (
		<SafeAreaView className='flex flex-1 flex-col bg-white'>
			<View className='mx-4 mb-2 mt-2 flex flex-col gap-4'>
				<View className='flex flex-row items-center justify-center'>
					<TouchableOpacity
						onPress={() => router.push('/(pages)/giftcards')}
						className='absolute left-0'
					>
						<ChevronLeft
							size={20}
							color='#ff2056'
						/>
					</TouchableOpacity>
					<Text className='text-center font-playfair-semibold text-2xl font-bold text-[#ff0256]'>
						Giftcard Offers
					</Text>
				</View>
				<Text className='text-center text-sm text-gray-500'>{merchantName as string}</Text>
				{isFetching ? (
					<View className='mt-10 flex flex-1 items-center justify-center'>
						<ActivityIndicator
							size='large'
							color='#ff2056'
						/>
					</View>
				) : (
					<View className='flex flex-col gap-4'>
						<Card>
							<CardHeader className='pb-2'>
								<Text className='text-lg font-semibold text-black'>
									{merchantName as string}
								</Text>
							</CardHeader>
							<CardContent className='gap-2'>
								<Text className='mt-1 text-sm text-gray-700'>
									Minimum amount: ${minStr ?? '-'} • Maximum amount: $
									{maxStr ?? '-'}
								</Text>
							</CardContent>
						</Card>

						<Card>
							<CardHeader className='pb-2'>
								<Text className='text-lg font-semibold text-black'>
									Enter amount
								</Text>
							</CardHeader>
							<CardContent className='gap-3'>
								<Input
									placeholder='$0.00'
									keyboardType='numeric'
									value={amount}
									onChangeText={setAmount}
									className='bg-white'
								/>
								<Text className='text-xs text-gray-500'>
									Allowed range: {minStr ?? '-'} – {maxStr ?? '-'}
								</Text>
								<View className='mt-1 flex flex-row gap-2'>
									<Button
										variant='secondary'
										onPress={() => {
											if (min !== undefined) setAmount(String(min));
										}}
									>
										<Text>Min</Text>
									</Button>
									<Button
										variant='secondary'
										onPress={() => {
											if (min !== undefined && max !== undefined) {
												const mid = (min + max) / 2;
												setAmount(
													String(
														Math.round((mid + Number.EPSILON) * 100) /
															100,
													),
												);
											}
										}}
									>
										<Text>Mid</Text>
									</Button>
									<Button
										variant='secondary'
										onPress={() => {
											if (max !== undefined) setAmount(String(max));
										}}
									>
										<Text>Max</Text>
									</Button>
								</View>
								{isAmountNumber && (
									<Text className='mt-1 text-sm text-gray-700'>
										You’ll pay ${amountValue}
									</Text>
								)}
								<Button
									onPress={handlePurchase}
									disabled={!isWithinRange}
									className='mt-2 rounded-xl bg-[#ff2056]'
								>
									<Text className='text-center font-semibold text-white'>
										Purchase
									</Text>
								</Button>
							</CardContent>
						</Card>
					</View>
				)}
			</View>
		</SafeAreaView>
	);
}
