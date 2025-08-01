import { View, Text, SafeAreaView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function DeleteAccount() {
	const router = useRouter();

	return (
		<SafeAreaView className="flex flex-col flex-1 bg-white">
			<Pressable
				onPress={() => router.back()}
				className="flex flex-col justify-start items-end px-5 mb-2"
			>
				<Text className="text-black text-sm font-bold">CANCEL</Text>
			</Pressable>

			<View className="flex flex-col flex-1 mx-5">
				<Text className="font-playfair-semibold text-3xl">
					Delete My Account
				</Text>
			</View>
		</SafeAreaView>
	);
}
