import { forgotPassword } from '@/services/auth';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, Text, View } from 'react-native';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';

const EggorLogo = require('@/assets/images/eggor-logo.png');

export default function ForgotPasswordForm() {
	const [email, setEmail] = useState('');
	const [loading, setLoading] = useState(false);
	const [submitted, setSubmitted] = useState(false);
	const router = useRouter();

	async function handleForgotPassword() {
		setLoading(true);
		try {
			await forgotPassword(email);
			setSubmitted(true);
		} catch (error) {
			Alert.alert(
				'Forgot Password failed',
				error instanceof Error ? error.message : 'Forgot Password failed',
			);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		if (submitted) {
			setTimeout(() => {
				router.replace('/login');
			}, 3000);
		}
	}, [submitted, router]);

	if (submitted) {
		return (
			<View className="flex-1 items-center justify-center gap-y-4 bg-white p-12 text-center">
				<Text className="text-4xl font-bold tracking-tighter text-[#E63946]">
					Reset Password Sent
				</Text>
				<Image
					source={EggorLogo}
					className="w-50 h-50 mt-20 animate-bounce"
					resizeMode="contain"
				/>
				<Text className="mt-2 text-center text-base text-gray-500">
					Please check your email for a reset link. Redirecting to login in 3 seconds...
				</Text>
			</View>
		);
	}

	return (
		<View className="flex-1 justify-center gap-y-4 bg-white p-8">
			<View className="items-center">
				<Text className="text-4xl font-bold tracking-tighter text-[#E63946]">
					Forgot Password
				</Text>
				<Text className="mt-2 text-base text-gray-500">
					Please enter your email to reset your password.
				</Text>
			</View>

			<Input
				placeholder="Enter your email"
				value={email}
				onChangeText={setEmail}
				autoCapitalize="none"
				autoComplete="email"
				keyboardType="email-address"
				className="overflow-hidden rounded-2xl border-2 border-gray-300 bg-white text-black"
			/>

			<View className="mt-4 gap-y-4">
				<Button
					className="rounded-full bg-[#E63946] py-3"
					onPress={handleForgotPassword}
					disabled={loading}
				>
					<Text className="text-xl font-semibold text-white">
						{loading ? 'Sending reset email...' : 'Send Reset Email'}
					</Text>
				</Button>
			</View>
		</View>
	);
}
