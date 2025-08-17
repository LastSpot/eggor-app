import { ScrollView, View, RefreshControl, SafeAreaView } from 'react-native';
import { getPlaidAccounts } from '@/services/plaid';
import { useQuery } from '@tanstack/react-query';
import BankCollapse from '@/components/wallet/BankCollapse';
import { Text } from '@/components/ui/text';
import AddBankButton from '@/components/wallet/AddBankButton';
import { SearchX, Landmark, EggFried } from 'lucide-react-native';
import { getBalance } from '@/services/balance';
import { Separator } from '@/components/ui/separator';
import { PlaidItem } from '@/types/Plaid';

export default function Wallet() {
	const {
		data: walletData,
		isFetching,
		isError,
		refetch,
	} = useQuery({
		queryKey: ['walletData'],
		queryFn: async () => {
			const [accounts, balance] = await Promise.all([
				getPlaidAccounts(),
				getBalance(),
			]);
			return { accounts, balance };
		},
	});

	return (
		<SafeAreaView className="flex-1 bg-white">
			<ScrollView
				className="flex flex-col flex-1 bg-white p-2"
				refreshControl={
					<RefreshControl
						refreshing={isFetching}
						onRefresh={refetch}
						tintColor="#ff2056" // iOS loading wheel color - rose
						colors={['#ff2056', '#e01c4a']} // Android loading wheel colors - rose shades
						progressBackgroundColor="#ff2056" // Android background - light rose
					/>
				}
			>
				<View className="flex flex-col gap-4 border-0 bg-[#ff2056] shadow-sm flex-1 mx-5 rounded-2xl p-6 pb-10">
					<Text className="text-4xl font-playfair-semibold text-white">
						Rewards Balance
					</Text>
					<Text className="text-4xl text-white">
						{isFetching
							? '$0'
							: walletData
							? `$${walletData?.balance}`
							: '$0'}
					</Text>
				</View>
				<View className="flex flex-col mt-5 mb-5 gap-4 px-2">
					{isError ? (
						<View className="flex items-center justify-center py-10 px-8 gap-4">
							<SearchX size={48} color="#9ca3af" />
							<Text className="text-2xl font-playfair-semibold text-gray-500 text-center">
								Error Fetching Your Bank Accounts
							</Text>
							<Text className="text-base text-gray-400 text-center">
								There seems to be an error fetching your
								accounts. Please check back later!
							</Text>
						</View>
					) : isFetching ? (
						<View className="flex items-center justify-center py-10 px-8 gap-4">
							<EggFried size={48} color="#9ca3af" />
							<Text className="text-2xl font-playfair-semibold text-gray-500 text-center">
								Getting your accounts...
							</Text>
						</View>
					) : walletData && walletData?.accounts?.length > 0 ? (
						walletData?.accounts.map(
							(account: PlaidItem, index: number) => (
								<BankCollapse
									key={`${account.institution_id}-${index}`}
									item={account}
									loading={isFetching}
									onSuccess={refetch}
								/>
							)
						)
					) : (
						<View className="flex items-center justify-center py-10 px-8 gap-4 mt-10">
							<Landmark size={48} color="#ff2056" />
							<Text className="text-2xl font-playfair-semibold text-gray-500 text-center">
								Add a bank account to get started
							</Text>
						</View>
					)}
				</View>
				<Separator className="my-2" />
				<Text className="text-gray-500 text-center">
					Remember, you can add more bank accounts with existing
					linked bank institutions by modifying them above!
				</Text>
				<Separator className="my-2" />
				<AddBankButton loading={isFetching} onSuccess={refetch} />
				<Text className="text-gray-500 text-center">
					Note: always select all the accounts you want to connect
					regardless of session.
				</Text>
			</ScrollView>
		</SafeAreaView>
	);
}
