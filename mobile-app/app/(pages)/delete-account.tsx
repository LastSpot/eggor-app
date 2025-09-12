import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { deleteUser } from '@/services/auth';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, SafeAreaView, View } from 'react-native';

export default function DeleteAccount() {
	const router = useRouter();
	const [checked, setChecked] = useState(false);

	const { mutate, isPending } = useMutation({
		mutationFn: deleteUser,
		onSuccess: () => {
			router.replace('/');
		},
		onError: () => {
			Alert.alert('Error deleting user');
		},
		onMutate: () => {
			if (!checked) {
				Alert.alert('Please check the box to delete your account');
				return;
			}
		},
	});

	return (
		<SafeAreaView className='flex flex-1 flex-col bg-white'>
			<View className='flex flex-1 flex-col justify-between'>
				<View className='flex flex-1 flex-col gap-2'>
					<Pressable
						onPress={() => router.back()}
						className='mb-2 flex flex-col items-end justify-start px-5'
					>
						<Text className='text-sm font-bold text-black'>CANCEL</Text>
					</Pressable>

					<View className='mx-5 mb-5 flex flex-col'>
						<Text className='font-playfair-semibold text-3xl text-black'>
							Delete My Account
						</Text>
					</View>
					<Separator className='my-4' />
					<View className='mx-5 mt-5 flex flex-col gap-4'>
						<Text className='font-playfair-semibold text-2xl text-black'>
							Deleting your Eggor account will result in the following:
						</Text>
						<Text className='font-playfair-semibold text-xl text-black'>
							- Your wallet balance and rewards will be deleted, including any pending
							rewards.
						</Text>
						<Text className='font-playfair-semibold text-xl text-black'>
							- All personal information will be deleted.
						</Text>

						<Text className='font-playfair-semibold text-xl text-black'>
							- You will no longer be able to use the app.
						</Text>
						<Text className='font-playfair-semibold text-xl text-black'>
							- You may create a new account but the personal information, rewards,
							and transactions associated with your old account will not be
							transferred or restored.
						</Text>
					</View>
					<View className='mx-5 mt-6 flex flex-row items-center justify-center gap-2'>
						<Checkbox
							checked={checked}
							onCheckedChange={setChecked}
							className='border-gray-800'
						/>
						<Text className='text-lg text-black'>
							I understand and agree to delete my account.
						</Text>
					</View>
				</View>
				<View className='mx-5'>
					<Button
						onPress={() => mutate()}
						className='mt-10 w-full items-center justify-center rounded-xl bg-[#ff2056]'
						size='lg'
						disabled={isPending || !checked}
					>
						<Text className='text-white'>
							{isPending ? 'DELETING...' : 'DELETE ACCOUNT'}
						</Text>
					</Button>
				</View>
			</View>
		</SafeAreaView>
	);
}
