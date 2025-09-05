import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { devEnv, isValidEmail } from '@/lib/utils';
import { emailLogin } from '@/services/auth';
import { useMutation } from '@tanstack/react-query';
import { Link, useRouter } from 'expo-router';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react-native';
import React, { useState } from 'react';
import {
	Alert,
	KeyboardAvoidingView,
	Platform,
	Pressable,
	SafeAreaView,
	ScrollView,
	TouchableOpacity,
	View,
} from 'react-native';

export default function LoginPage() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const router = useRouter();

	const isFormValid =
		(email || '').trim() !== '' && (password || '').trim() !== '' && isValidEmail(email);

	const { mutate: loginMutation, isPending } = useMutation({
		mutationFn: () => emailLogin(email, password),
		onSuccess: () => {
			router.push('/home');
		},
		onError: (error: Error) => {
			if (devEnv()) {
				console.error('Error logging in:', error);
			}
			Alert.alert('Login failed');
		},
	});

	return (
		<SafeAreaView className='flex flex-1 flex-col gap-10 bg-white'>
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
							href='/'
							asChild
						>
							<Button
								variant='ghost'
								size='icon'
								className='active:bg-transparent'
							>
								<ChevronLeft
									size={20}
									color='#ff2056'
								/>
							</Button>
						</Link>
						<Text className='ml-5 font-playfair-semibold text-6xl text-[#ff2056]'>
							Welcome back!
						</Text>
					</View>

					<View className='m-4 gap-12'>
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
						<View className='flex flex-col gap-4'>
							<Text className='font-playfair text-xl font-semibold text-black'>
								Enter your password
							</Text>
							<View className='relative'>
								<Input
									placeholder='Password'
									value={password}
									onChangeText={setPassword}
									autoComplete='password'
									secureTextEntry={!showPassword}
									className='min-h-[50px] rounded-md border-0 bg-white px-5 text-black shadow-sm'
								/>
								<Pressable
									className='absolute bottom-0 right-6 top-2 items-center justify-center'
									onPress={() => setShowPassword(!showPassword)}
								>
									{showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
								</Pressable>
							</View>

							<View className='mt-2 flex-row justify-start'>
								<Link
									href='/forgot-password'
									asChild
								>
									<TouchableOpacity>
										<Text className='font-poppins text-sm text-gray-500'>
											FORGOT PASSWORD?
										</Text>
									</TouchableOpacity>
								</Link>
							</View>
						</View>
					</View>

					<View className='items-center gap-4'>
						<Button
							className='mb-10 w-[380px] rounded-xl bg-[#ff2056]'
							size='lg'
							onPress={() => loginMutation()}
							disabled={!isFormValid || isPending}
						>
							<Text className='font-poppins text-2xl font-semibold text-white'>
								{isPending ? 'HACKING IN...' : 'LOG IN'}
							</Text>
						</Button>

						<View className='flex-row items-center justify-center gap-1'>
							<Text className='text-gray-500'>Don&apos;t have an account? </Text>
							<Link
								href='/email-register'
								asChild
							>
								<TouchableOpacity>
									<Text className='font-playfair-semibold text-lg text-gray-800'>
										Register
									</Text>
								</TouchableOpacity>
							</Link>
						</View>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}
