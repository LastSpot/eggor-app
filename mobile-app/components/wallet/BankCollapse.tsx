import { View, Image, TouchableOpacity } from 'react-native';
import { PlaidItem } from '@/types/Plaid';
import {
	Collapsible,
	CollapsibleTrigger,
	CollapsibleContent,
} from '@/components/ui/collapsible';
import { Landmark, ChevronUp, ChevronDown } from 'lucide-react-native';
import { useState } from 'react';
import BankAccountCard from './BankAccountCard';
import ModifyButton from './ModifyButton';
import UnlinkButton from './UnlinkDialog';
import Color from 'color';
import { Text } from '@/components/ui/text';

export default function BankCollapse({
	item,
	loading,
	setLoading,
	onSuccess,
}: {
	item: PlaidItem;
	loading: boolean;
	setLoading: (loading: boolean) => void;
	onSuccess: () => void;
}) {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<Collapsible open={isOpen} onOpenChange={setIsOpen}>
			<View
				className="flex flex-row items-center justify-between gap-4 border-2 rounded-full p-4 mb-2"
				style={{
					borderColor: item.institution_color
						? item.institution_color
						: '#ff2056',
					backgroundColor: Color(item.institution_color ?? '#ff2056')
						.lighten(0.9)
						.hex(),
				}}
			>
				<View className="flex flex-row items-center gap-2">
					{item.institution_logo ? (
						<Image
							src={`data:image/png;base64,${item.institution_logo}`}
							alt={item.institution_name}
							width={24}
							height={24}
							className="rounded-full border-0"
						/>
					) : (
						<Landmark className="size-4" />
					)}
					<Text
						className={`text-sm font-semibold text-${
							item.institution_color ?? 'black'
						}`}
					>
						{item.institution_name}
					</Text>
				</View>

				<View className="flex flex-row items-center gap-2">
					<ModifyButton
						institution_id={item.institution_id}
						loading={loading}
						setLoading={setLoading}
						onSuccess={onSuccess}
					/>
					<UnlinkButton
						institution_id={item.institution_id}
						loading={loading}
						setLoading={setLoading}
						onSuccess={onSuccess}
					/>
					<CollapsibleTrigger asChild>
						<TouchableOpacity className="size-8">
							{isOpen ? (
								<ChevronUp className="size-4" color="black" />
							) : (
								<ChevronDown className="size-4" color="black" />
							)}
						</TouchableOpacity>
					</CollapsibleTrigger>
				</View>
			</View>
			<CollapsibleContent className="flex flex-col gap-2">
				{item.accounts.map((account, index) => (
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
