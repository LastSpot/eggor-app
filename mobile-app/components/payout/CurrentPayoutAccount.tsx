import { Text } from '@/components/ui/text';
import { CurrentPayoutAccountData } from '@/types/Payout';
import { CreditCard } from 'lucide-react-native';
import { View } from 'react-native';
import { Separator } from '../ui/separator';

export default function CurrentPayoutAccount({
	currentPayoutAccount,
	isLoading,
	isError,
}: {
	currentPayoutAccount: CurrentPayoutAccountData | null;
	isLoading: boolean;
	isError: boolean;
}) {
	return (
		<View className='mx-4'>
			<View className='mb-4 mt-4 flex flex-row items-center justify-between'>
				<Text className='text-lg font-semibold text-[#ff2056]'>Current payout account</Text>
			</View>
			{isLoading ? (
				<View className='flex flex-row items-center justify-between rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4'>
					<View className='flex min-w-0 flex-1 flex-row items-center gap-3'>
						<CreditCard
							size={20}
							color='#9ca3af'
						/>
						<View className='min-w-0 flex-1'>
							<Text className='text-base font-medium text-gray-800'>
								Getting payout account...
							</Text>
							<Text className='text-xs text-gray-600'>
								Please wait while we get your payout account.
							</Text>
						</View>
					</View>
				</View>
			) : isError ? (
				<View className='flex flex-row items-center justify-between rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4'>
					<View className='flex min-w-0 flex-1 flex-row items-center gap-3'>
						<CreditCard
							size={20}
							color='#9ca3af'
						/>
						<View className='min-w-0 flex-1'>
							<Text className='text-base font-medium text-gray-800'>
								Error getting payout account
							</Text>
							<Text className='text-xs text-gray-600'>Please try again later.</Text>
						</View>
					</View>
				</View>
			) : !currentPayoutAccount ? (
				<View className='flex flex-row items-center justify-between rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4'>
					<View className='flex min-w-0 flex-1 flex-row items-center gap-3'>
						<CreditCard
							size={20}
							color='#9ca3af'
						/>
						<View className='min-w-0 flex-1'>
							<Text className='text-base font-medium text-gray-800'>
								No payout account set
							</Text>
							<Text className='text-xs text-gray-600'>
								Select one of your linked accounts below.
							</Text>
						</View>
					</View>
				</View>
			) : (
				<View className='flex flex-row items-center justify-between rounded-xl border border-gray-200 p-4'>
					<View className='flex min-w-0 flex-1 flex-row items-center gap-3'>
						<CreditCard
							size={20}
							color='#374151'
						/>
						<View className='min-w-0 flex-1'>
							<Text
								className='text-base font-medium text-black'
								numberOfLines={1}
								ellipsizeMode='tail'
							>
								{currentPayoutAccount.bank_name}
							</Text>
							<Text className='text-xs text-gray-700'>
								Account ending in {currentPayoutAccount.last4}
							</Text>
						</View>
					</View>
				</View>
			)}
			<Separator className='my-6 bg-gray-400' />
		</View>
	);
}
