import { ScrollView, View, RefreshControl, SafeAreaView } from 'react-native';
import { getPlaidAccounts } from '@/services/plaid';
import { useState, useCallback, useEffect } from 'react';
import BankCollapse from '@/components/wallet/BankCollapse';
import { Text } from '@/components/ui/text';
import { PlaidItem } from '@/types/Plaid';
import AddBankButton from '@/components/wallet/AddBankButton';
import { SearchX, Landmark } from 'lucide-react-native';
import { getBalance } from '@/services/balance';
import { Separator } from '@/components/ui/separator';
import { devEnv } from '@/lib/utils';

export default function Wallet() {
	const [isLoading, setLoading] = useState(false);
	const [accounts, setAccounts] = useState<PlaidItem[]>([]);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState<boolean | null>(false);
	const [balance, setBalance] = useState<number>(0);

	const fetchAccounts = useCallback(async () => {
		try {
			setLoading(true);
			const accountsData = await getPlaidAccounts();
			setAccounts(accountsData);
		} catch (error) {
			// TODO: Handle error
			if (devEnv()) {
				console.error('Error fetching bank accounts:', error);
			}
			setError(true);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		const loadAccounts = async () => {
			await fetchAccounts();
			const balanceData = await getBalance();
			setBalance(balanceData);
		};

		loadAccounts();
	}, [fetchAccounts]);

	const onSuccess = useCallback(async () => {
		await fetchAccounts();
	}, [fetchAccounts]);

	const onRefresh = useCallback(async () => {
		setRefreshing(true);
		await fetchAccounts();
		setRefreshing(false);
	}, [fetchAccounts]);

	return (
		<SafeAreaView className="flex-1 bg-white">
			<ScrollView
				className="flex flex-col flex-1 bg-white p-2"
				refreshControl={
					<RefreshControl
						refreshing={isLoading}
						onRefresh={onRefresh}
						tintColor="#ff2056" // iOS loading wheel color - rose
						colors={['#ff2056', '#e01c4a']} // Android loading wheel colors - rose shades
						progressBackgroundColor="#ff2056" // Android background - light rose
					/>
				}
			>
				<View className="flex flex-col gap-4 border-0 bg-[#ff2056] shadow-sm flex-1 mx-5 rounded-2xl p-6 pb-10">
					<Text className="text-4xl font-playfair-semibold">
						Rewards Balance
					</Text>
					<Text className="text-4xl text-white">${balance}</Text>
				</View>
				<View className="flex flex-col mt-5 mb-5 gap-4 px-2">
					{error ? (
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
					) : isLoading && !refreshing ? (
						<Text className="font-semibold">
							Getting your accounts...
						</Text>
					) : accounts.length > 0 ? (
						accounts.map((account, index) => (
							<BankCollapse
								key={`${account.item_id}-${index}`}
								item={account}
								loading={isLoading}
								setLoading={setLoading}
								onSuccess={onSuccess}
							/>
						))
					) : (
						<View className="flex items-center justify-center py-10 px-8 gap-4">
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
				<AddBankButton
					loading={isLoading}
					setLoading={setLoading}
					onSuccess={onSuccess}
				/>
				<Text className="text-gray-500 text-center">
					Note: always select all the accounts you want to connect
					regardless of session.
				</Text>
			</ScrollView>
		</SafeAreaView>
	);
}
