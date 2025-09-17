import CurrentPayoutAccount from '@/components/payout/CurrentPayoutAccount';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { formatCentsDisplay, formatCurrency } from '@/lib/utils';
import { getBalance } from '@/services/balance';
import { createPayoutTransfer, getCurrentPayoutAccount } from '@/services/payout';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useFocusEffect, useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { Alert, Pressable, SafeAreaView, View } from 'react-native';

export default function WithdrawBalance() {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [amountCents, setAmountCents] = useState<string>('');

	const {
		data: payoutAccount,
		isFetching: payoutAccountIsFetching,
		isError: payoutAccountIsError,
		refetch: payoutAccountRefetch,
	} = useQuery({
		queryKey: ['payout_account'],
		queryFn: getCurrentPayoutAccount,
	});

	const {
		data: balance,
		isFetching: balanceIsFetching,
		refetch: balanceRefetch,
	} = useQuery({
		queryKey: ['balance'],
		queryFn: getBalance,
	});

	useFocusEffect(
		useCallback(() => {
			payoutAccountRefetch();
			balanceRefetch();
		}, [payoutAccountRefetch, balanceRefetch]),
	);

	const { mutate, isPending } = useMutation({
		mutationFn: (amount: number) => createPayoutTransfer(amount),
		onError: (_error) => {
			Alert.alert('Error withdrawing balance');
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ['balance'] });
			Alert.alert('Withdrawal Completed');
			router.push('/(tabs)/wallet');
		},
	});

	const onChangeAmount = (text: string) => {
		const digitsOnly = text.replace(/\D/g, '');
		setAmountCents(digitsOnly);
	};

	const onWithdraw = () => {
		if (!payoutAccount) {
			Alert.alert('No payout account', 'Please set a payout account before withdrawing.');
			return;
		}

		const cents = parseInt(amountCents, 10);
		if (isNaN(cents) || cents <= 0) {
			Alert.alert('Invalid amount', 'Enter a valid amount greater than 0.');
			return;
		}

		const availableCents = Math.floor((balance ?? 0) * 100);
		if (cents > availableCents) {
			Alert.alert('Insufficient balance', 'Amount exceeds your available balance.');
			return;
		}

		mutate(cents);
	};

	return (
		<SafeAreaView className='flex flex-1 flex-col bg-white'>
			<View className='mb-2 mt-5 flex flex-col gap-4'>
				<Pressable
					onPress={() => router.push('/(tabs)/wallet')}
					className='ml-2'
				>
					<ChevronLeft
						size={20}
						color='#ff2056'
					/>
				</Pressable>
				<CurrentPayoutAccount
					currentPayoutAccount={payoutAccount!}
					isLoading={payoutAccountIsFetching}
					isError={payoutAccountIsError}
				/>
				<View className='px-4'>
					<Text className='mb-2 text-lg font-semibold text-[#ff2056]'>
						Withdraw amount
					</Text>
					<Input
						keyboardType='numeric'
						placeholder='0.00'
						value={formatCentsDisplay(amountCents)}
						onChangeText={onChangeAmount}
						className='bg-white text-black'
					/>
					<Text className='mt-2 text-sm text-gray-600'>
						Available:{' '}
						{balanceIsFetching ? '$0' : balance ? formatCurrency(balance) : '$0'}
					</Text>
					<Button
						className='mt-4 bg-[#ff2056]'
						disabled={isPending || !payoutAccount || payoutAccountIsError}
						onPress={onWithdraw}
					>
						<Text className='text-white'>
							{isPending ? 'Withdrawing...' : 'Withdraw'}
						</Text>
					</Button>
				</View>
			</View>
		</SafeAreaView>
	);
}
