import React, { useState } from 'react';
import { View, Alert, Pressable, SafeAreaView } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { emailLogin } from '@/services/auth';
import { Eye, EyeOff, ChevronLeft } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { capitalizeFirstLetter, isValidEmail, devEnv } from '@/lib/utils';

export default function LoginPage() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	const isFormValid =
		(email || '').trim() !== '' &&
		(password || '').trim() !== '' &&
		isValidEmail(email);

	const handleLogin = async () => {
		setLoading(true);
		try {
			await emailLogin(email, password);
			router.replace('/home');
		} catch (error) {
			if (devEnv()) {
				console.error('Error logging in:', error);
			}
			Alert.alert(
				'Login failed',
				error instanceof Error
					? capitalizeFirstLetter(error.message)
					: 'An unexpected error occurred'
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<SafeAreaView className="flex flex-col flex-1 gap-10 bg-white">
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
						className="bg-white border-0 shadow-sm rounded-md text-black p-6 min-h-[60px] h-auto"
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
							className="bg-white border-0 shadow-sm rounded-md text-black p-6 min-h-[60px] h-auto"
						/>
						<Pressable
							className="absolute right-6 top-5 bottom-0 justify-center items-center"
							onPress={() => setShowPassword(!showPassword)}
						>
							{showPassword ? (
								<EyeOff size={18} />
							) : (
								<Eye size={18} />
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
					onPress={handleLogin}
					disabled={!isFormValid || loading}
				>
					<Text className="font-semibold text-2xl text-white font-poppins">
						{loading ? 'HACKING IN...' : 'LOG IN'}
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
		</SafeAreaView>
	);
}
