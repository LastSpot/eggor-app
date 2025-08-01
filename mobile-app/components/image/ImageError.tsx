import { EggFried } from 'lucide-react-native';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';

export default function ImageError() {
	return (
		<View className="w-full h-full items-center justify-center bg-gray-200 rounded-md">
			<EggFried size={32} color="gray" />
			<Text className="text-gray-500 mt-1 text-xs">Image not found</Text>
		</View>
	);
}
