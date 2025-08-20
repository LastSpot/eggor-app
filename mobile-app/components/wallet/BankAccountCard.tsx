import { PlaidAccount } from '@/types/Plaid';
import React from 'react';
import { Text, View } from 'react-native';

export default function BankAccountCard({
	account,
	color,
}: {
	account: PlaidAccount;
	color?: string | null;
}) {
	return (
		<View
			className="flex flex-col gap-2 rounded-3xl border-2 bg-white p-4"
			style={{ borderColor: color ? color : '#ff2056' }}
		>
			<Text className="text-lg font-semibold">{account.name}</Text>
			<Text className="text-sm">**** {account.mask}</Text>
		</View>
	);
}
