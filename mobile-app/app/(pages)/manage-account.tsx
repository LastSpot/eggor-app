import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import useAuth from '@/hooks/useAuth';
import { isValidEmail } from '@/lib/utils';
import { updateContact } from '@/services/auth';
import { useMutation } from '@tanstack/react-query';
import { Link, useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Alert, Pressable, SafeAreaView, View } from 'react-native';

export default function ManageAccount() {
	const router = useRouter();
	const { user } = useAuth();
	const [name, setName] = useState('');
	const [oldName, setOldName] = useState('');
	const [email, setEmail] = useState('');
	const [oldEmail, setOldEmail] = useState('');

	const { mutate, isPending } = useMutation({
		mutationFn: (values: { email: string; name: string }) =>
			updateContact(values.email, values.name),
		onSuccess: () => {
			router.push('/(tabs)/account/transactions');
			Alert.alert('Account updated successfully');
		},
	});

	useEffect(() => {
		if (user) {
			setName(user.user_metadata.display_name);
			setOldName(user.user_metadata.display_name);
			setEmail(user.email as string);
			setOldEmail(user.email as string);
		}
	}, [user]);

	const validCheck = (isValidEmail(email as string) && email !== oldEmail) || name !== oldName;

	return (
		<SafeAreaView className='flex flex-1 flex-col bg-white'>
			<View className='flex flex-1 flex-col justify-between'>
				<View className='flex flex-1 flex-col'>
					<View className='mb-2 ml-5 mt-5 flex flex-col gap-4'>
						<Pressable onPress={() => router.push('/(tabs)/account/transactions')}>
							<Text className='text-sm font-bold text-gray-500'>BACK</Text>
						</Pressable>
						<Text className='mb-4 mt-3 font-playfair-semibold text-4xl text-[#ff2056]'>
							Manage Account
						</Text>
						<Text className='font-bold text-gray-800'>CONTACT INFO</Text>
					</View>
					<Separator className='my-1 bg-gray-300' />
					<View className='mx-5 mt-6 flex flex-col gap-2'>
						<Text className='font-playfair text-xl font-semibold text-black'>NAME</Text>
						<Input
							placeholder='Name'
							value={name}
							onChangeText={setName}
							autoCapitalize='none'
							autoComplete='name'
							keyboardType='default'
							className='min-h-[60px] justify-center border-0 border-b border-gray-300 bg-white text-black'
						/>
						<Text className='font-playfair text-xl font-semibold text-black'>
							EMAIL
						</Text>
						<Input
							placeholder='Email'
							value={email}
							onChangeText={setEmail}
							autoCapitalize='none'
							autoComplete='email'
							keyboardType='email-address'
							className='min-h-[60px] justify-center border-0 border-b border-gray-300 bg-white text-black'
						/>
						<Button
							className='mt-10 w-full items-center justify-center rounded-xl bg-[#ff2056]'
							size='lg'
							onPress={() => {
								mutate({ email, name });
							}}
							disabled={!validCheck || isPending}
						>
							<Text className='font-poppins text-2xl font-semibold text-white'>
								{isPending ? 'SAVING...' : 'SAVE CHANGES'}
							</Text>
						</Button>
					</View>
				</View>
				<View className='flex flex-col'>
					<Link
						href='/change-password'
						asChild
					>
						<Pressable className='flex flex-row items-center justify-between border-t border-gray-300 p-5'>
							<Text className='text-lg text-black'>Change Password</Text>
							<ChevronRight
								size={24}
								color='black'
							/>
						</Pressable>
					</Link>
					<Separator className='bg-gray-300' />
					<Link
						href='/delete-account'
						asChild
					>
						<Pressable className='mb-4 flex flex-row items-center justify-between border-b border-gray-300 p-5'>
							<Text className='text-lg text-black'>Delete Account</Text>
							<ChevronRight
								size={24}
								color='black'
							/>
						</Pressable>
					</Link>
				</View>
			</View>
		</SafeAreaView>
	);
}
