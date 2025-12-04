import SearchBar from '@/components/search/SearchBar';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { getMerchants } from '@/services/fluz';
import { FluzMerchant } from '@/types/Fluz';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Pressable, SafeAreaView, ScrollView, View } from 'react-native';

export default function GiftCards() {
	const { data, isFetching } = useQuery({
		queryKey: ['giftcard_merchants'],
		queryFn: getMerchants,
		staleTime: 1000 * 60 * 60 * 24, // 24 hours
	});

	const { query } = useLocalSearchParams();
	const router = useRouter();

	const q = typeof query === 'string' ? query.toLowerCase().trim() : '';
	const filtered = (data ?? []).filter((m: FluzMerchant) => m.name.toLowerCase().includes(q));

	return (
		<SafeAreaView className='flex flex-1 flex-col bg-white'>
			<View className='flex flex-1 flex-col'>
				<View className='mb-2 ml-5 mt-5 flex flex-col gap-4'>
					<Pressable onPress={() => router.push('/(tabs)/account/transactions')}>
						<Text className='text-sm font-bold text-gray-500'>BACK</Text>
					</Pressable>
					<Text className='mb-1 mt-3 font-playfair-semibold text-4xl text-[#ff2056]'>
						Giftcards
					</Text>
					<View className='mr-5'>
						<SearchBar placeholder='Search for a giftcard' />
					</View>
					<ScrollView>
						{isFetching ? (
							<View className='mt-4 flex flex-1 items-center justify-center'>
								<ActivityIndicator
									size='large'
									color='#ff2056'
								/>
							</View>
						) : (
							<View className='gap-4'>
								{filtered.map((merchant: FluzMerchant) => (
									<Pressable
										key={merchant.merchantId}
										className='active:opacity-80'
										onPress={() =>
											router.push({
												pathname: '/(pages)/giftcard-offers',
												params: { merchantName: merchant.name },
											})
										}
									>
										<Card className='mr-5'>
											<CardHeader>
												<CardTitle className='font-playfair-semibold text-2xl text-black'>
													{merchant.name}
												</CardTitle>
											</CardHeader>
										</Card>
									</Pressable>
								))}
							</View>
						)}
					</ScrollView>
				</View>
			</View>
		</SafeAreaView>
	);
}
