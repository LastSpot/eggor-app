import { SafeAreaView, View, Text, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '~/components/ui/button';
import { ChevronLeft, Eye, EyeOff, PartyPopper } from 'lucide-react-native';
import { Input } from '~/components/ui/input';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { updatePassword } from '@/services/auth';
import { devEnv } from '@/lib/utils';

export default function ChangePassword() {
	const [showPassword, setShowPassword] = useState(false);
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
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
		onSuccess: () => {
			setTimeout(() => {
				router.back();
			}, 3000);
		},
		onError: (error: Error) => {
			if (devEnv()) {
				console.error('Error updating password:', error);
			}
			Alert.alert('Error', error.message);
		},
	});

	if (isSuccess) {
		return (
			<SafeAreaView className="flex flex-col flex-1 bg-white">
				<View className="flex flex-col flex-1 items-center justify-center gap-4 mx-5">
					<PartyPopper size={80} color="#ff2056" strokeWidth={1.5} />
					<Text className="text-2xl font-poppins text-gray-500 text-center">
						Password updated successfully
					</Text>
					<Text className="text-md font-poppins text-gray-500 text-center">
						You will be redirected to the account page in 3 seconds.
					</Text>
				</View>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView className="flex flex-col flex-1 bg-white">
			<View className="flex flex-col items-start gap-8 mb-5">
				<Pressable onPress={() => router.back()} className="mx-5 mt-2">
					<ChevronLeft size={20} color="#ff2056" />
				</Pressable>
				<View className="flex flex-col">
					<Text className="text-6xl text-[#ff2056] ml-5 font-playfair-semibold">
						Choose a new password!
					</Text>
				</View>
			</View>

			<View className="gap-12 m-4 mb-10">
				<View className="flex flex-col gap-4">
					<Text className="text-lg font-poppins text-gray-500">
						Choose a password.
					</Text>
					<View className="relative">
						<Input
							placeholder="Password"
							value={password}
							onChangeText={(text) => setPassword(text)}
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
					<View className="flex flex-col mt-6">
						<Text className="text-sm font-poppins text-gray-500">
							Password must include the following:
						</Text>
						<Text className="text-sm font-poppins text-gray-500">
							At least 1 uppercase letter
						</Text>
						<Text className="text-sm font-poppins text-gray-500">
							At least 1 lowercase letter
						</Text>
						<Text className="text-sm font-poppins text-gray-500">
							At least 1 number
						</Text>
						<Text className="text-sm font-poppins text-gray-500">
							At least 1 special character
						</Text>
						<Text className="text-sm font-poppins text-gray-500">
							At least 8 characters long
						</Text>
					</View>
				</View>
				<View className="gap-4">
					<Text className="text-lg font-poppins text-gray-500">
						Confirm your password.
					</Text>
					<Input
						placeholder="Confirm Password"
						value={confirmPassword}
						onChangeText={(text) => setConfirmPassword(text)}
						autoCapitalize="none"
						autoComplete="password"
						secureTextEntry={true}
						className="bg-white border-0 shadow-sm rounded-md text-black p-6 min-h-[60px] h-auto"
					/>
					<Text className="text-sm font-poppins text-gray-500">
						Must match the password above.
					</Text>
				</View>
			</View>

			<View className="flex flex-col items-center justify-center mt-10">
				<Button
					size="lg"
					className="w-[350px] mb-10 bg-[#ff2056] rounded-lg items-center justify-center"
					onPress={() => update()}
					disabled={!isFormValid || isPending}
				>
					<Text className="text-white font-poppins text-xl">
						{isPending ? 'UPDATING...' : 'UPDATE PASSWORD'}
					</Text>
				</Button>
			</View>
		</SafeAreaView>
	);
}
