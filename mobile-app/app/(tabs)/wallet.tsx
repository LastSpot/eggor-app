import { ScrollView, View, RefreshControl, SafeAreaView } from 'react-native';
import { getPlaidAccounts } from '@/services/plaid';
import { useState, useCallback, useEffect } from 'react';
import BankCollapse from '@/components/wallet/BankCollapse';
import { Text } from '@/components/ui/text';
import { PlaidItem } from '@/types/Plaid';
import AddBankButton from '@/components/wallet/AddBankButton';

export default function Wallet() {
	const [isLoading, setLoading] = useState(false);
	const [accounts, setAccounts] = useState<PlaidItem[]>([]);
	const [refreshing, setRefreshing] = useState(false);

	const fetchAccounts = useCallback(async () => {
		try {
			setLoading(true);
			const accountsData = await getPlaidAccounts();
			setAccounts(accountsData);
		} catch (error) {
			console.error('Failed to fetch accounts:', error);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		const loadAccounts = async () => {
			await fetchAccounts();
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
				<Text className="text-2xl font-bold text-center text-[#E63946]">
					Wallet
				</Text>
				<View className="flex flex-col mt-10 gap-4 px-2">
					{isLoading && !refreshing ? (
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
						<Text className="font-semibold text-black">
							Add a bank account to get started
						</Text>
					)}
				</View>
				<AddBankButton
					loading={isLoading}
					setLoading={setLoading}
					onSuccess={onSuccess}
				/>
			</ScrollView>
		</SafeAreaView>
	);
}
