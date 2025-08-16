import { View, Pressable } from 'react-native';
import { Search } from 'lucide-react-native';
import Icon from '../TabIcon';
import { Link } from 'expo-router';
import { Text } from '@/components/ui/text';

export default function SearchBar() {
	return (
		<Link href="/search" asChild>
			<Pressable className="flex flex-row items-center bg-white border-0 shadow-sm rounded-full text-black p-2 w-[350px] mt-2 justify-between">
				<View className="flex flex-row items-center gap-3 pl-2">
					<Search size={20} color="black" />
					<View>
						<Text className="text-black text-lg font-playfair-semibold">
							Find Eggor
						</Text>
						<Text className="text-gray-700 text-xs font-poppins-regular">
							Earn cash with every Eggor meal
						</Text>
					</View>
				</View>
				<Icon color="#ff2056" />
			</Pressable>
		</Link>
	);
}
