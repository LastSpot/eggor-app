import { View, SafeAreaView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { deleteUser } from '@/services/auth';
import { useState } from 'react';
import { devEnv } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';

export default function DeleteAccount() {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const [checked, setChecked] = useState(false);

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
				<View className="flex flex-col flex-1 gap-2">
					<Pressable
						onPress={() => router.back()}
						className="flex flex-col justify-start items-end px-5 mb-2"
					>
						<Text className="text-black text-sm font-bold">
							CANCEL
						</Text>
					</Pressable>

					<View className="flex flex-col mx-5 mb-5">
						<Text className="font-playfair-semibold text-3xl text-black">
							Delete My Account
						</Text>
					</View>
					<Separator className="my-4" />
					<View className="flex flex-col mx-5 mt-5 gap-4">
						<Text className="font-playfair-semibold text-2xl text-black">
							Deleting your Eggor account will result in the
							following:
						</Text>
						<Text className="font-playfair-semibold text-xl text-black">
							- Your wallet balance and rewards will be deleted,
							including any pending rewards.
						</Text>
						<Text className="font-playfair-semibold text-xl text-black">
							- All personal information will be deleted.
						</Text>

						<Text className="font-playfair-semibold text-xl text-black">
							- You will no longer be able to use the app.
						</Text>
						<Text className="font-playfair-semibold text-xl text-black">
							- You may create a new account but the personal
							information, rewards, and transactions associated
							with your old account will not be transferred or
							restored.
						</Text>
					</View>
					<View className="flex flex-row items-center justify-center gap-2 mx-5 mt-6">
						<Checkbox
							checked={checked}
							onCheckedChange={setChecked}
							className="border-gray-800"
						/>
						<Text className="text-lg text-black">
							I understand and agree to delete my account.
						</Text>
					</View>
				</View>
				<View className="mx-5">
					<Button
						onPress={handleDeleteUser}
						className="w-full bg-[#ff2056] rounded-xl mt-10 items-center justify-center"
						size="lg"
						disabled={isLoading || !checked}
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
