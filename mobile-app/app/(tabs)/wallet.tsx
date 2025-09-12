import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import AddBankButton from '@/components/wallet/AddBankButton';
import BankCollapse from '@/components/wallet/BankCollapse';
import { formatCurrency } from '@/lib/utils';
import { getBalance } from '@/services/balance';
import { getCurrentPayoutAccount } from '@/services/payout';
import { getPlaidAccounts } from '@/services/plaid';
import { PlaidItem } from '@/types/Plaid';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'expo-router';
import { EggFried, HandCoins, Landmark, SearchX } from 'lucide-react-native';
import { RefreshControl, SafeAreaView, ScrollView, TouchableOpacity, View } from 'react-native';

export default function Wallet() {
	const {
		data: balance,
		isFetching: balanceIsFetching,
		isError: balanceIsError,
		refetch: balanceRefetch,
	} = useQuery({
		queryKey: ['balance'],
		queryFn: getBalance,
	});

	const {
		data: accounts,
		isFetching: accountsIsFetching,
		isError: accountsIsError,
		refetch: accountsRefetch,
	} = useQuery({
		queryKey: ['bank_accounts'],
		queryFn: getPlaidAccounts,
		staleTime: 60000,
	});

	const {
		data: payoutAccount,
		isFetching: payoutAccountIsFetching,
		refetch: payoutAccountRefetch,
	} = useQuery({
		queryKey: ['payout_account'],
		queryFn: getCurrentPayoutAccount,
	});

	const onRefresh = () => {
		balanceRefetch();
		accountsRefetch();
		payoutAccountRefetch();
	};

	return (
		<SafeAreaView className='flex-1 bg-white'>
			<ScrollView
				className='flex flex-1 flex-col bg-white p-2'
				refreshControl={
					<RefreshControl
						refreshing={
							balanceIsFetching || accountsIsFetching || payoutAccountIsFetching
						}
						onRefresh={onRefresh}
						tintColor='#ff2056'
						colors={['#ff2056', '#e01c4a']}
						progressBackgroundColor='#ff2056'
					/>
				}
			>
				<View className='mx-5 flex flex-1 flex-col gap-4 rounded-2xl border-0 bg-[#ff2056] p-6 pb-10 shadow-sm'>
					<Text className='font-playfair-semibold text-4xl text-white'>
						Rewards Balance
					</Text>
					<View className='flex flex-row items-center justify-between'>
						<Text className='text-4xl text-white'>
							{balanceIsFetching ? '$0' : balance ? formatCurrency(balance) : '$0'}
						</Text>
						{(balance ?? 0) > 0 && payoutAccount && (
							<Link
								href='/withdraw-balance'
								asChild
							>
								<TouchableOpacity className='flex items-center justify-center'>
									<HandCoins
										size={24}
										color='white'
									/>
								</TouchableOpacity>
							</Link>
						)}
					</View>
				</View>
				<View className='mb-5 mt-5 flex flex-col gap-4 px-2'>
					{balanceIsError || accountsIsError ? (
						<View className='flex items-center justify-center gap-4 px-8 py-10'>
							<SearchX
								size={48}
								color='#9ca3af'
							/>
							<Text className='text-center font-playfair-semibold text-2xl text-gray-500'>
								Error Fetching Your Bank Accounts
							</Text>
							<Text className='text-center text-base text-gray-400'>
								There seems to be an error fetching your accounts. Please check back
								later!
							</Text>
						</View>
					) : balanceIsFetching || accountsIsFetching || payoutAccountIsFetching ? (
						<View className='flex items-center justify-center gap-4 px-8 py-10'>
							<EggFried
								size={48}
								color='#9ca3af'
							/>
							<Text className='text-center font-playfair-semibold text-2xl text-gray-500'>
								Getting your accounts...
							</Text>
						</View>
					) : accounts && accounts?.length > 0 ? (
						accounts.map((account: PlaidItem, index: number) => (
							<BankCollapse
								key={`${index}`}
								item={account}
								loading={accountsIsFetching}
								onSuccess={accountsRefetch}
							/>
						))
					) : (
						<View className='mt-10 flex items-center justify-center gap-4 px-8 py-10'>
							<Landmark
								size={48}
								color='#ff2056'
							/>
							<Text className='text-center font-playfair-semibold text-2xl text-gray-500'>
								Add a bank account to get started
							</Text>
						</View>
					)}
				</View>
				<Separator className='my-2' />
				<Text className='text-center text-gray-500'>
					Remember, you can add more bank accounts with existing linked bank institutions
					by modifying them above!
				</Text>
				<Separator className='my-2' />
				<AddBankButton
					loading={accountsIsFetching}
					onSuccess={accountsRefetch}
				/>
				<Text className='mb-10 text-center text-gray-500'>
					Note: always select all the accounts you want to connect regardless of session.
				</Text>
			</ScrollView>
		</SafeAreaView>
	);
}
