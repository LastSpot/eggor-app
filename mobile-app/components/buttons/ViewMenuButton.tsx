import { Linking, TouchableOpacity } from 'react-native';
import { SquareMenu } from 'lucide-react-native';
import { Text } from '../ui/text';
import { getMenu } from '@/services/menu';
import { useQuery } from '@tanstack/react-query';

export default function ViewMenuButton({ location_id }: { location_id: number }) {
	const { data: menuUrl } = useQuery({
		queryKey: ['menu', location_id],
		queryFn: () => getMenu(location_id),
	});

	if (!menuUrl) return null;

	return (
		<TouchableOpacity
			className='flex flex-row items-center gap-2'
			onPress={() => Linking.openURL(menuUrl)}
		>
			<Text className='text-[10px] font-semibold text-black'>VIEW MENU</Text>
			<SquareMenu
				size={16}
				color='black'
			/>
		</TouchableOpacity>
	);
}
