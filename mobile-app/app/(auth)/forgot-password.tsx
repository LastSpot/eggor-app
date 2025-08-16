import { useState } from 'react';
import {
	SafeAreaView,
	View,
	Text,
	ScrollView,
	KeyboardAvoidingView,
	Platform,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { ChevronLeft } from 'lucide-react-native';
import { forgotPassword } from '@/services/auth';
import { isValidEmail } from '@/lib/utils';
import { useMutation } from '@tanstack/react-query';

export default function ForgotPassword() {
	const [email, setEmail] = useState('');
	const router = useRouter();

	const isFormValid = (email || '').trim() !== '' && isValidEmail(email);

	const {
		mutate: forgotPasswordMutation,
		isPending,
		isSuccess,
		isError,
	} = useMutation({
		mutationFn: () => forgotPassword(email),
		onSuccess: () => {
			setTimeout(() => {
				router.replace('/login');
			}, 3000);
		},
		onError: () => {
			setTimeout(() => {
				router.replace('/login');
			}, 3000);
		},
	});

	if (isSuccess) {
		return (
			<SafeAreaView className="flex flex-col flex-1 gap-10 bg-white">
				<Text className="text-6xl text-[#ff0256] ml-5 font-playfair-semibold mt-10">
					Reset Password Sent
				</Text>
				<Text className="text-xl text-black ml-5 font-playfair-semibold">
					Please check your email for a reset link. Redirecting to
					login in 3 seconds...
				</Text>
			</SafeAreaView>
		);
	}

	if (isError) {
		return (
			<SafeAreaView className="flex flex-col flex-1 gap-10 bg-white">
				<Text className="text-6xl text-[#ff0256] ml-5 font-playfair-semibold mt-10">
					Failed to reset password
				</Text>
				<Text className="text-xl text-black ml-5 font-playfair-semibold">
					Please try again later or contact support.
				</Text>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView className="flex-1 bg-white">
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
						<Link href="/login" asChild>
							<Button
								variant="ghost"
								size="icon"
								className="active:bg-transparent"
							>
								<ChevronLeft size={20} color="#ff0256" />
							</Button>
						</Link>
						<Text className="text-6xl text-[#ff0256] ml-5 font-playfair-semibold">
							Let&apos;s get you back in!
						</Text>
					</View>

					<View className="flex gap-12 mx-5">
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
					</View>

					<View className="flex gap-4 items-center mt-12">
						<Button
							className="w-[80%] mx-4 bg-[#ff0256] rounded-xl"
							size="lg"
							onPress={() => forgotPasswordMutation()}
							disabled={!isFormValid || isPending}
						>
							<Text className="font-semibold text-2xl text-white font-poppins">
								{isPending
									? 'INVESTIGATING...'
									: 'RESET PASSWORD'}
							</Text>
						</Button>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}
