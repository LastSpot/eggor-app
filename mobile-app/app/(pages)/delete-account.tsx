import { View, SafeAreaView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { deleteUser } from '@/services/auth';
import { useState } from 'react';
import { devEnv } from '@/lib/utils';

export default function DeleteAccount() {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);

	const handleDeleteUser = async () => {
		setIsLoading(true);
		try {
			await deleteUser();
			router.replace('/');
		} catch (error) {
			if (devEnv()) {
				console.error('Error deleting user:', error);
			}
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<SafeAreaView className="flex flex-col flex-1 bg-white">
			<View className="flex flex-col flex-1 justify-between">
				<View className="flex flex-col flex-1">
					<Pressable
						onPress={() => router.back()}
						className="flex flex-col justify-start items-end px-5 mb-2"
					>
						<Text className="text-black text-sm font-bold">
							CANCEL
						</Text>
					</Pressable>

					<View className="flex flex-col flex-1 mx-5">
						<Text className="font-playfair-semibold text-3xl text-black">
							Delete My Account
						</Text>
					</View>
				</View>
				<View className="mx-5">
					<Button
						onPress={handleDeleteUser}
						className="w-full bg-[#ff2056] rounded-xl mt-10 items-center justify-center"
						size="lg"
						disabled={isLoading}
					>
						<Text className="text-white">
							{isLoading ? 'DELETING...' : 'DELETE ACCOUNT'}
						</Text>
					</Button>
				</View>
			</View>
		</SafeAreaView>
	);
}
