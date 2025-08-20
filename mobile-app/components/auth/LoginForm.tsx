import { signIn } from '@/services/auth';
import { Link, useRouter } from 'expo-router';
import { Eye, EyeOff } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';

export default function LoginForm() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	async function handleLogin() {
		setLoading(true);
		try {
			await signIn(email, password);
			router.replace('/home');
		} catch (error) {
			Alert.alert('Login failed', error instanceof Error ? error.message : 'Login failed');
		} finally {
			setLoading(false);
		}
	}

	return (
		<View className="flex-1 justify-center gap-y-4 bg-white p-8">
			<View className="items-center">
				<Text className="text-4xl font-bold tracking-tighter text-[#E63946]">
					Log in to your account
				</Text>
				<Text className="mt-2 text-base text-gray-500">
					Welcome back! Please enter your details.
				</Text>
			</View>

			<View className="gap-y-4">
				<Input
					placeholder="Enter your email"
					value={email}
					onChangeText={setEmail}
					autoCapitalize="none"
					autoComplete="email"
					keyboardType="email-address"
					className="overflow-hidden rounded-2xl border-2 border-gray-300 bg-white text-black"
				/>
				<View className="relative">
					<Input
						placeholder="Enter your password"
						value={password}
						onChangeText={setPassword}
						autoComplete="password"
						secureTextEntry={!showPassword}
						className="relative overflow-hidden rounded-2xl border-2 border-gray-300 bg-white text-black"
					/>
					<Pressable
						className="absolute right-4 top-1/2 -translate-y-1/2"
						onPress={() => setShowPassword(!showPassword)}
					>
						{showPassword ? (
							<EyeOff
								size={24}
								color="#E63946"
							/>
						) : (
							<Eye
								size={24}
								color="#E63946"
							/>
						)}
					</Pressable>
				</View>
			</View>

			<View className="mt-4 gap-y-4">
				<Button
					className="rounded-full bg-[#E63946] py-3"
					onPress={handleLogin}
					disabled={loading}
				>
					<Text className="text-xl font-semibold text-white">
						{loading ? 'Logging in...' : 'Log in'}
					</Text>
				</Button>

				<View className="mt-2 flex-row justify-center">
					<Text className="text-gray-500">Don&apos;t have an account? </Text>
					<Link
						href="/register"
						asChild
					>
						<Pressable>
							<Text className="font-semibold text-[#E63946]">Register</Text>
						</Pressable>
					</Link>
				</View>
				<View className="mt-2 flex-row justify-center">
					<Text className="text-gray-500">Forgot your password? </Text>
					<Link
						href="/forgot-password"
						asChild
					>
						<Pressable>
							<Text className="font-semibold text-[#E63946]">Reset Password</Text>
						</Pressable>
					</Link>
				</View>
			</View>
		</View>
	);
}
