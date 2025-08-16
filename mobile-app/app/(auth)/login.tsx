import React, { useState } from 'react';
import {
	View,
	Alert,
	Pressable,
	SafeAreaView,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { emailLogin } from '@/services/auth';
import { Eye, EyeOff, ChevronLeft } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { isValidEmail, devEnv } from '@/lib/utils';
import { useMutation } from '@tanstack/react-query';

export default function LoginPage() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const router = useRouter();

	const isFormValid =
		(email || '').trim() !== '' &&
		(password || '').trim() !== '' &&
		isValidEmail(email);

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
		<SafeAreaView className="flex flex-col flex-1 gap-10 bg-white">
			<KeyboardAvoidingView
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
				className="flex-1"
			>
				<ScrollView
					contentContainerStyle={{ flexGrow: 1 }}
					keyboardShouldPersistTaps="handled"
					keyboardDismissMode="on-drag"
				>
					<View className="flex flex-col items-start gap-8">
						<Link href="/" asChild>
							<Button
								variant="ghost"
								size="icon"
								className="active:bg-transparent"
							>
								<ChevronLeft size={20} color="#ff2056" />
							</Button>
						</Link>
						<Text className="text-6xl text-[#ff2056] ml-5 font-playfair-semibold">
							Welcome back!
						</Text>
					</View>

					<View className="gap-12 m-4">
						<View className="flex flex-col gap-4">
							<Text className="text-xl font-semibold text-black font-playfair">
								Enter your email
							</Text>
							<Input
								placeholder="Email"
								value={email}
								onChangeText={setEmail}
								autoCapitalize="none"
								autoComplete="email"
								keyboardType="email-address"
								className="bg-white border-0 shadow-sm rounded-md text-black p-6 min-h-[70px]"
							/>
						</View>
						<View className="flex flex-col gap-4">
							<Text className="text-xl font-semibold text-black font-playfair">
								Enter your password
							</Text>
							<View className="relative">
								<Input
									placeholder="Password"
									value={password}
									onChangeText={setPassword}
									autoComplete="password"
									secureTextEntry={!showPassword}
									className="bg-white border-0 shadow-sm rounded-md text-black p-6 min-h-[70px]"
								/>
								<Pressable
									className="absolute right-6 top-8 bottom-0 justify-center items-center"
									onPress={() =>
										setShowPassword(!showPassword)
									}
								>
									{showPassword ? (
										<EyeOff size={22} />
									) : (
										<Eye size={22} />
									)}
								</Pressable>
							</View>

							<View className="flex-row justify-start mt-6">
								<Link href="/forgot-password">
									<Text className="text-sm font-poppins text-gray-500">
										FORGOT PASSWORD?
									</Text>
								</Link>
							</View>
						</View>
					</View>

					<View className="gap-4 items-center">
						<Button
							className="w-[380px] mb-10 bg-[#ff2056] rounded-xl"
							size="lg"
							onPress={() => loginMutation()}
							disabled={!isFormValid || isPending}
						>
							<Text className="font-semibold text-2xl text-white font-poppins">
								{isPending ? 'HACKING IN...' : 'LOG IN'}
							</Text>
						</Button>

						<View className="flex-row items-center justify-center gap-1">
							<Text className="text-gray-500">
								Don&apos;t have an account?{' '}
							</Text>
							<Link href="/email-register">
								<Text className="text-lg font-playfair-semibold text-gray-800">
									Register
								</Text>
							</Link>
						</View>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}
