import { Text } from '@/components/ui/text';
import { EggFried } from 'lucide-react-native';
import { View } from 'react-native';

export default function ImageError() {
	return (
		<View className="h-full w-full items-center justify-center rounded-md bg-gray-50">
			<EggFried
				size={32}
				color="gray"
			/>
			<Text className="mt-1 font-poppins text-xs text-black">Image not found</Text>
		</View>
	);
}
