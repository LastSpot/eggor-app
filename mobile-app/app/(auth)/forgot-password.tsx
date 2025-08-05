import { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, Alert } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { ChevronLeft } from 'lucide-react-native';
import { forgotPassword } from '@/services/auth';
import { isValidEmail, devEnv } from '@/lib/utils';

export default function ForgotPassword() {
	const [email, setEmail] = useState('');
	const [loading, setLoading] = useState(false);
	const [submitted, setSubmitted] = useState(false);
	const router = useRouter();

	const isFormValid = (email || '').trim() !== '' && isValidEmail(email);

	const handleForgotPassword = async () => {
		try {
			setLoading(true);
			await forgotPassword(email);
			setSubmitted(true);
		} catch (error) {
			if (devEnv()) {
				console.error('Error resetting password:', error);
			}
			Alert.alert(
				'Forgot Password failed',
				error instanceof Error
					? error.message
					: 'Forgot Password failed'
			);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (submitted) {
			setTimeout(() => {
				router.replace('/login');
			}, 3000);
		}
	}, [submitted, router]);

	if (submitted) {
		return (
			<SafeAreaView className="flex flex-col flex-1 gap-10 bg-white">
				<Text className="text-6xl text-black ml-5 font-playfair-semibold mt-10">
					Reset Password Sent
				</Text>
				<Text className="text-xl text-black ml-5 font-playfair-semibold">
					Please check your email for a reset link. Redirecting to
					login in 3 seconds...
				</Text>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView className="flex flex-col flex-1 gap-10 bg-white">
			<View className="flex flex-col items-start gap-8">
				<Link href="/login" asChild>
					<Button
						variant="ghost"
						size="icon"
						className="active:bg-transparent"
					>
						<ChevronLeft size={20} />
					</Button>
				</Link>
				<Text className="text-6xl text-black ml-5 font-playfair-semibold">
					Let&apos;s get you back in!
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
			</View>

			<View className="items-center">
				<Button
					className="w-[380px] mb-10 bg-gray-800 rounded-xl"
					size="lg"
					onPress={handleForgotPassword}
					disabled={!isFormValid || loading}
				>
					<Text className="font-semibold text-2xl text-white font-poppins">
						{loading ? 'INVESTIGATING...' : 'RESET PASSWORD'}
					</Text>
				</Button>
			</View>
		</SafeAreaView>
	);
}
