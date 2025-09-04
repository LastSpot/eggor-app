import CurrentPayoutAccount from '@/components/payout/CurrentPayoutAccount';
import PayoutSetupButton from '@/components/payout/PayoutSetupButton';
import PayoutUpdateButton from '@/components/payout/PayoutUpdateButton';
import { Text } from '@/components/ui/text';
import { getCurrentPayoutAccount } from '@/services/payout';
import { useFocusEffect } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useCallback } from 'react';
import { SafeAreaView, TouchableOpacity, View } from 'react-native';

export default function PayoutAccount() {
	const router = useRouter();

	const {
		data,
		isFetching,
		isError,
		refetch: payoutAccountRefetch,
	} = useQuery({
		queryKey: ['payout_account'],
		queryFn: getCurrentPayoutAccount,
	});

	useFocusEffect(
		useCallback(() => {
			payoutAccountRefetch();
		}, [payoutAccountRefetch]),
	);

	return (
		<SafeAreaView className='flex flex-1 flex-col bg-white'>
			<View className='mx-4 mb-2 mt-2 flex flex-col gap-4'>
				<View className='flex flex-row items-center justify-center'>
					<TouchableOpacity
						onPress={() => router.push('/(tabs)/account/transactions')}
						className='absolute left-0'
					>
						<ChevronLeft
							size={20}
							color='#ff2056'
						/>
					</TouchableOpacity>
					<Text className='text-center font-playfair-semibold text-2xl font-bold text-[#ff0256]'>
						Payout Account Selection
					</Text>
				</View>
				<Text className='text-base text-gray-600'>
					Select the bank account where you want to receive cashback payouts.
				</Text>
			</View>

			<CurrentPayoutAccount
				currentPayoutAccount={data!}
				isLoading={isFetching}
				isError={isError}
			/>

			{isFetching || isError ? (
				<></>
			) : !data ? (
				<PayoutSetupButton loading={isFetching} />
			) : (
				<PayoutUpdateButton />
			)}
		</SafeAreaView>
	);
}
