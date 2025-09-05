import { isValidEmail } from '@/lib/utils';
import { forgotPassword } from '@/services/auth';
import { useMutation } from '@tanstack/react-query';
import { Link, useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';

export default function ForgotPassword() {
	const [email, setEmail] = useState('');
	const [countdown, setCountdown] = useState(3);
	const router = useRouter();

	const isFormValid = (email || '').trim() !== '' && isValidEmail(email);

	const {
		mutate: forgotPasswordMutation,
		isPending,
		isSuccess,
		isError,
	} = useMutation({
		mutationFn: () => forgotPassword(email),
		onError: () => {
			setTimeout(() => {
				router.replace('/login');
			}, 3000);
		},
	});

	useEffect(() => {
		if (!isSuccess) return;
		setCountdown(3);
		const intervalId = setInterval(() => {
			setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
		}, 1000);
		const timeoutId = setTimeout(() => {
			router.replace('/login');
		}, 3000);
		return () => {
			clearInterval(intervalId);
			clearTimeout(timeoutId);
		};
	}, [isSuccess, router]);

	if (isSuccess) {
		return (
			<SafeAreaView className='flex flex-1 flex-col gap-10 bg-white'>
				<Text className='ml-5 mt-10 font-playfair-semibold text-6xl text-[#ff0256]'>
					Reset Password Sent
				</Text>
				<Text className='ml-5 font-playfair-semibold text-xl text-black'>
					Please check your email for a reset link. Redirecting to login in {countdown}{' '}
					second{countdown === 1 ? '' : 's'}...
				</Text>
			</SafeAreaView>
		);
	}

	if (isError) {
		return (
			<SafeAreaView className='flex flex-1 flex-col gap-10 bg-white'>
				<Text className='ml-5 mt-10 font-playfair-semibold text-6xl text-[#ff0256]'>
					Failed to reset password
				</Text>
				<Text className='ml-5 font-playfair-semibold text-xl text-black'>
					Please try again later or contact support.
				</Text>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView className='flex-1 bg-white'>
			<KeyboardAvoidingView
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
				className='flex-1'
			>
				<ScrollView
					contentContainerStyle={{ flexGrow: 1 }}
					keyboardShouldPersistTaps='handled'
					keyboardDismissMode='on-drag'
				>
					<View className='flex flex-col items-start gap-8'>
						<Link
							href='/login'
							asChild
						>
							<Button
								variant='ghost'
								size='icon'
								className='active:bg-transparent'
							>
								<ChevronLeft
									size={20}
									color='#ff0256'
								/>
							</Button>
						</Link>
						<Text className='ml-5 font-playfair-semibold text-6xl text-[#ff0256]'>
							Let&apos;s get you back in!
						</Text>
					</View>

					<View className='mx-5 flex gap-12'>
						<View className='flex flex-col gap-4'>
							<Text className='font-playfair text-xl font-semibold text-black'>
								Enter your email
							</Text>
							<Input
								placeholder='Email'
								value={email}
								onChangeText={setEmail}
								autoCapitalize='none'
								autoComplete='email'
								keyboardType='email-address'
								className='min-h-[50px] rounded-md border-0 bg-white px-5 text-black shadow-sm'
							/>
						</View>
					</View>

					<View className='mt-12 flex items-center gap-4'>
						<Button
							className='mx-4 w-[80%] rounded-xl bg-[#ff0256]'
							size='lg'
							onPress={() => forgotPasswordMutation()}
							disabled={!isFormValid || isPending}
						>
							<Text className='font-poppins text-2xl font-semibold text-white'>
								{isPending ? 'INVESTIGATING...' : 'RESET PASSWORD'}
							</Text>
						</Button>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}
