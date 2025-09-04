import { Checkbox } from '@/components/ui/checkbox';
import { Text } from '@/components/ui/text';
import { PlaidAccount, PlaidItem } from '@/types/Plaid';
import { Landmark } from 'lucide-react-native';
import { SectionList, TouchableOpacity, View } from 'react-native';

export default function CurrentAccountList({
	sections,
	selectedAccount,
	setSelectedAccount,
}: {
	sections: PlaidItem[];
	selectedAccount: { account_id: string; institution_id: string } | null;
	setSelectedAccount: (account: { account_id: string; institution_id: string }) => void;
}) {
	return (
		<View className='flex-1 px-4'>
			<SectionList
				sections={sections.map((section) => ({
					...section,
					data: section.accounts,
				}))}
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
								institution_id: section.institution_id,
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
									institution_id: section.institution_id,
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
