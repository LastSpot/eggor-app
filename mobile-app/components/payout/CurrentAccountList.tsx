import { Checkbox } from '@/components/ui/checkbox';
import { Text } from '@/components/ui/text';
import { PlaidAccount } from '@/types/Plaid';
import { Landmark } from 'lucide-react-native';
import { SectionList, TouchableOpacity, View } from 'react-native';

export default function CurrentAccountList({
	sections,
	selectedAccount,
	setSelectedAccount,
}: {
	sections: {
		institution_name: string;
		color?: string;
		access_token: string;
		data: PlaidAccount[];
	}[];
	selectedAccount: { account_id: string; access_token: string; institution_name: string } | null;
	setSelectedAccount: (account: {
		account_id: string;
		access_token: string;
		institution_name: string;
	}) => void;
}) {
	return (
		<View className='flex-1 px-4'>
			<SectionList
				sections={sections}
				keyExtractor={(item: PlaidAccount) => item.account_id}
				renderSectionHeader={({ section }) => (
					<View className='mb-4 mt-4 flex flex-row items-center justify-between'>
						<Text className='text-lg font-semibold text-black'>
							{section.institution_name}
						</Text>
					</View>
				)}
				renderItem={({ item, section }) => (
					<TouchableOpacity
						onPress={() =>
							setSelectedAccount({
								account_id: item.account_id,
								access_token: section.access_token,
								institution_name: section.institution_name,
							})
						}
						className='flex flex-row items-center justify-between rounded-xl border border-gray-200 p-4'
					>
						<View className='flex min-w-0 flex-1 flex-row items-center gap-3'>
							<Landmark
								size={20}
								color='#374151'
							/>
							<View className='min-w-0 flex-1'>
								<Text
									className='text-base font-medium text-black'
									numberOfLines={1}
									ellipsizeMode='tail'
								>
									**** {item.mask}
								</Text>
								<Text className='text-xs text-gray-500'>
									Account ending in {item.mask}
								</Text>
							</View>
						</View>
						<Checkbox
							checked={selectedAccount?.account_id === item.account_id}
							onCheckedChange={() =>
								setSelectedAccount({
									account_id: item.account_id,
									access_token: section.access_token,
									institution_name: section.institution_name,
								})
							}
						/>
					</TouchableOpacity>
				)}
				ItemSeparatorComponent={() => <View className='h-2' />}
				stickySectionHeadersEnabled={false}
				ListFooterComponent={<View className='h-6' />}
			/>
		</View>
	);
}
