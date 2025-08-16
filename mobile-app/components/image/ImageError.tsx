import { EggFried } from 'lucide-react-native';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';

export default function ImageError() {
	return (
		<View className="w-full h-full items-center justify-center bg-gray-50 rounded-md">
			<EggFried size={32} color="gray" />
			<Text className="text-black mt-1 text-xs font-poppins">
				Image not found
			</Text>
		</View>
	);
}
