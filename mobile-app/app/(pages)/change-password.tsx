import { devEnv } from '@/lib/utils';
import { updatePassword } from '@/services/auth';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { ChevronLeft, Eye, EyeOff, PartyPopper } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Alert, Pressable, SafeAreaView, Text, View } from 'react-native';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';

export default function ChangePassword() {
	const [showPassword, setShowPassword] = useState(false);
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [countdown, setCountdown] = useState(3);
	const router = useRouter();

	const isFormValid =
		(password || '').trim() !== '' &&
		(confirmPassword || '').trim() !== '' &&
		password === confirmPassword;

	const {
		mutate: update,
		isPending,
		isSuccess,
	} = useMutation({
		mutationFn: () => updatePassword(password),
		onError: (error: Error) => {
			if (devEnv()) {
				console.error('Error updating password:', error);
			}
			Alert.alert('Error', error.message);
		},
	});

	useEffect(() => {
		if (!isSuccess) return;
		setCountdown(3);
		const intervalId = setInterval(() => {
			setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
		}, 1000);
		const timeoutId = setTimeout(() => {
			router.push('/manage-account');
		}, 3000);
		return () => {
			clearInterval(intervalId);
			clearTimeout(timeoutId);
		};
	}, [isSuccess, router]);

	if (isSuccess) {
		return (
			<SafeAreaView className='flex flex-1 flex-col bg-white'>
				<View className='mx-5 flex flex-1 flex-col items-center justify-center gap-4'>
					<PartyPopper
						size={80}
						color='#ff2056'
						strokeWidth={1.5}
					/>
					<Text className='text-center font-poppins text-2xl text-gray-500'>
						Password updated successfully
					</Text>
					<Text className='text-md text-center font-poppins text-gray-500'>
						You will be redirected to the account page in {countdown} second
						{countdown === 1 ? '' : 's'}.
					</Text>
				</View>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView className='flex flex-1 flex-col bg-white'>
			<View className='mb-5 flex flex-col items-start gap-8'>
				<Pressable
					onPress={() => router.push('/manage-account')}
					className='mx-5 mt-2'
				>
					<ChevronLeft
						size={20}
						color='#ff2056'
					/>
				</Pressable>
				<View className='flex flex-col'>
					<Text className='ml-5 font-playfair-semibold text-6xl text-[#ff2056]'>
						Choose a new password!
					</Text>
				</View>
			</View>

			<View className='m-4 mb-10 gap-12'>
				<View className='flex flex-col gap-4'>
					<Text className='font-poppins text-lg text-gray-500'>Choose a password.</Text>
					<View className='relative'>
						<Input
							placeholder='Password'
							value={password}
							onChangeText={(text) => setPassword(text)}
							autoComplete='password'
							secureTextEntry={!showPassword}
							className='min-h-[50px] rounded-md border-0 bg-white px-5 text-black shadow-sm'
						/>
						<Pressable
							className='absolute bottom-0 right-6 top-2 items-center justify-center'
							onPress={() => setShowPassword(!showPassword)}
						>
							{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
						</Pressable>
					</View>
					<View className='mt-6 flex flex-col'>
						<Text className='font-poppins text-sm text-gray-500'>
							Password must include the following:
						</Text>
						<Text className='font-poppins text-sm text-gray-500'>
							At least 1 uppercase letter
						</Text>
						<Text className='font-poppins text-sm text-gray-500'>
							At least 1 lowercase letter
						</Text>
						<Text className='font-poppins text-sm text-gray-500'>
							At least 1 number
						</Text>
						<Text className='font-poppins text-sm text-gray-500'>
							At least 1 special character
						</Text>
						<Text className='font-poppins text-sm text-gray-500'>
							At least 8 characters long
						</Text>
					</View>
				</View>
				<View className='gap-4'>
					<Text className='font-poppins text-lg text-gray-500'>
						Confirm your password.
					</Text>
					<Input
						placeholder='Confirm Password'
						value={confirmPassword}
						onChangeText={(text) => setConfirmPassword(text)}
						autoCapitalize='none'
						autoComplete='password'
						secureTextEntry={true}
						className='min-h-[50px] rounded-md border-0 bg-white px-5 text-black shadow-sm'
					/>
					<Text className='font-poppins text-sm text-gray-500'>
						Must match the password above.
					</Text>
				</View>
			</View>

			<View className='mt-10 flex flex-col items-center justify-center'>
				<Button
					size='lg'
					className='mb-10 w-[350px] items-center justify-center rounded-lg bg-[#ff2056]'
					onPress={() => update()}
					disabled={!isFormValid || isPending}
				>
					<Text className='font-poppins text-xl text-white'>
						{isPending ? 'UPDATING...' : 'UPDATE PASSWORD'}
					</Text>
				</Button>
			</View>
		</SafeAreaView>
	);
}
