import { Text } from '@/components/ui/text';
import { Link } from 'expo-router';
import { Search } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import Icon from '../TabIcon';

export default function SearchBar() {
	return (
		<Link
			href="/search"
			asChild
		>
			<Pressable className="mt-2 flex w-[350px] flex-row items-center justify-between rounded-full border-0 bg-white p-2 text-black shadow-sm">
				<View className="flex flex-row items-center gap-3 pl-2">
					<Search
						size={20}
						color="black"
					/>
					<View>
						<Text className="font-playfair-semibold text-lg text-black">
							Find Eggor
						</Text>
						<Text className="font-poppins-regular text-xs text-gray-700">
							Earn cash with every Eggor meal
						</Text>
					</View>
				</View>
				<Icon color="#ff2056" />
			</Pressable>
		</Link>
	);
}
