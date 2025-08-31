import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Text } from '@/components/ui/text';
import Color from 'color';
import { ChevronDown, ChevronUp, Landmark } from 'lucide-react-native';
import { useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { PlaidAccount, PlaidItem } from '../../types/Plaid';
import BankAccountCard from './BankAccountCard';
import ModifyButton from './ModifyButton';
import UnlinkButton from './UnlinkDialog';

export default function BankCollapse({
	item,
	loading,
	onSuccess,
}: {
	item: PlaidItem;
	loading: boolean;
	onSuccess: () => void;
}) {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<Collapsible
			open={isOpen}
			onOpenChange={setIsOpen}
		>
			<View
				className='mb-2 flex flex-row items-center justify-between gap-4 rounded-full border-2 p-4'
				style={{
					borderColor: item.institution_color ? item.institution_color : '#ff2056',
					backgroundColor: Color(item.institution_color ?? '#ff2056')
						.lighten(0.9)
						.hex(),
				}}
			>
				<View className='flex min-w-0 flex-1 flex-row items-center gap-2'>
					{item.institution_logo ? (
						<Image
							src={`data:image/png;base64,${item.institution_logo}`}
							alt={item.institution_name}
							width={24}
							height={24}
							className='rounded-full border-0'
						/>
					) : (
						<Landmark className='size-4' />
					)}
					<Text
						className={`text-sm font-semibold text-${
							item.institution_color ?? 'black'
						}`}
						numberOfLines={2}
						ellipsizeMode='tail'
					>
						{item.institution_name}
					</Text>
				</View>

				<View className='flex shrink-0 flex-row items-center gap-2'>
					<ModifyButton
						institution_id={item.institution_id}
						loading={loading}
						onSuccess={onSuccess}
					/>
					<UnlinkButton
						institution_id={item.institution_id}
						loading={loading}
						onSuccess={onSuccess}
					/>
					<CollapsibleTrigger asChild>
						<TouchableOpacity className='size-8'>
							{isOpen ? (
								<ChevronUp
									className='size-4'
									color='black'
								/>
							) : (
								<ChevronDown
									className='size-4'
									color='black'
								/>
							)}
						</TouchableOpacity>
					</CollapsibleTrigger>
				</View>
			</View>
			<CollapsibleContent className='flex flex-col gap-2'>
				{item.accounts.map((account: PlaidAccount, index: number) => (
					<BankAccountCard
						key={`${account.account_id}-${index}`}
						account={account}
						color={item.institution_color}
					/>
				))}
			</CollapsibleContent>
		</Collapsible>
	);
}
