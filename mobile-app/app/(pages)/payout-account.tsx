import CurrentAccountList from '@/components/payout/CurrentAccountList';
import CurrentPayoutAccount from '@/components/payout/CurrentPayoutAccount';
import PayoutSetupButton from '@/components/payout/PayoutSetupButton';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { getCurrentPayoutAccount, payoutSetupCheck, updatePayoutAccount } from '@/services/payout';
import { getPlaidAccounts } from '@/services/plaid';
import { PlaidItem } from '@/types/Plaid';
import { useFocusEffect } from '@react-navigation/native';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { ChevronLeft, EggFried, Landmark, SearchX } from 'lucide-react-native';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { SafeAreaView, TouchableOpacity, View } from 'react-native';

export default function PayoutAccount() {
	const router = useRouter();
	const [selectedAccount, setSelectedAccount] = useState<{
		account_id: string;
		access_token: string;
		institution_name: string;
	} | null>(null);
	const [currentPayoutAccount, setCurrentPayoutAccount] = useState<{
		plaid_account_id: string;
		plaid_account_mask: string;
		institution_name: string;
	} | null>(null);

	const {
		data: PayoutData,
		isFetching,
		isError,
		refetch,
	} = useQuery({
		queryKey: ['payoutAccounts'],
		queryFn: async () => {
			const [payout_account, plaid_accounts, payout_setup_check] = await Promise.all([
				getCurrentPayoutAccount(),
				getPlaidAccounts(),
				payoutSetupCheck(),
			]);
			setCurrentPayoutAccount(payout_account);
			return { payout_account, plaid_accounts, payout_setup_check };
		},
	});

	const { mutate: updatePayoutAccountMutation, isPending } = useMutation({
		mutationFn: (account: {
			account_id: string;
			access_token: string;
			institution_name: string;
		}) =>
			updatePayoutAccount(account.account_id, account.access_token, account.institution_name),
	});

	useFocusEffect(
		useCallback(() => {
			refetch();
		}, [refetch]),
	);

	const sections = useMemo(
		() =>
			(PayoutData?.plaid_accounts ?? []).map((item: PlaidItem) => ({
				institution_name: item.institution_name,
				color: item.institution_color ?? '#ff2056',
				access_token: item.access_token,
				data: item.accounts,
			})),
		[PayoutData?.plaid_accounts],
	);

	// Set the selected account to the current payout account
	useEffect(() => {
		if (!selectedAccount && currentPayoutAccount && PayoutData) {
			for (const item of PayoutData.plaid_accounts as PlaidItem[]) {
				const match = item.accounts.find(
					(account) => account.account_id === currentPayoutAccount.plaid_account_id,
				);
				if (match) {
					setSelectedAccount({
						account_id: currentPayoutAccount.plaid_account_id,
						access_token: item.access_token,
						institution_name: currentPayoutAccount.institution_name,
					});
					break;
				}
			}
		}
	}, [PayoutData, currentPayoutAccount, selectedAccount]);

	const valid =
		Boolean(selectedAccount) &&
		selectedAccount!.account_id !== currentPayoutAccount?.plaid_account_id;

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

			<CurrentPayoutAccount currentPayoutAccount={currentPayoutAccount} />

			{isError ? (
				<View className='mx-6 mt-10 flex items-center justify-center gap-4 px-8 py-10'>
					<SearchX
						size={48}
						color='#9ca3af'
					/>
					<Text className='text-center font-playfair-semibold text-2xl text-gray-500'>
						Error Fetching Your Bank Accounts
					</Text>
					<Text className='text-center text-base text-gray-400'>
						Please try again in a moment.
					</Text>
				</View>
			) : isFetching ? (
				<View className='mx-6 mt-10 flex items-center justify-center gap-4 px-8 py-10'>
					<EggFried
						size={48}
						color='#9ca3af'
					/>
					<Text className='text-center font-playfair-semibold text-2xl text-gray-500'>
						Loading your bank accounts...
					</Text>
				</View>
			) : PayoutData?.plaid_accounts && PayoutData?.plaid_accounts.length > 0 ? (
				<CurrentAccountList
					sections={sections}
					selectedAccount={selectedAccount}
					setSelectedAccount={setSelectedAccount}
				/>
			) : (
				<View className='mx-6 mt-10 flex items-center justify-center gap-4 px-8 py-10'>
					<Landmark
						size={48}
						color='#ff2056'
					/>
					<Text className='text-center font-playfair-semibold text-2xl text-gray-500'>
						You need to add a bank account to get started
					</Text>
				</View>
			)}

			<View className='absolute bottom-10 left-0 right-0'>
				{PayoutData?.payout_setup_check ? (
					<Button
						onPress={() => {
							if (selectedAccount) {
								updatePayoutAccountMutation(selectedAccount);
							}
						}}
						size='lg'
						className='mx-10 rounded-full bg-[#ff0256]'
						disabled={!valid || isFetching || isPending}
					>
						<Text className='text-center font-bold text-white'>
							{isFetching || isPending
								? 'Loading...'
								: valid
									? 'Confirm Change'
									: 'Select an account'}
						</Text>
					</Button>
				) : (
					<PayoutSetupButton />
				)}
			</View>
		</SafeAreaView>
	);
}
