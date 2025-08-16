import { View, SafeAreaView, Pressable, Alert } from 'react-native';
import { Text } from '@/components/ui/text';
import { useRouter, Link } from 'expo-router';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';
import useAuth from '@/hooks/useAuth';
import { isValidEmail } from '@/lib/utils';
import { updateEmail } from '@/services/auth';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react-native';
import { useMutation } from '@tanstack/react-query';

export default function ManageAccount() {
	const router = useRouter();
	const { user } = useAuth();
	const [email, setEmail] = useState('');
	const [oldEmail, setOldEmail] = useState('');

	const { mutate: updateEmailMutation, isPending } = useMutation({
		mutationFn: updateEmail,
		onSuccess: () => {
			router.back();
			Alert.alert('Email updated successfully');
		},
	});

	useEffect(() => {
		if (user?.email) {
			setEmail(user.email);
			setOldEmail(user.email);
		}
	}, [user]);

	const validCheck = isValidEmail(email as string) && email !== oldEmail;

	return (
		<SafeAreaView className="flex flex-col flex-1 bg-white">
			<View className="flex flex-col flex-1 justify-between">
				<View className="flex flex-col flex-1">
					<View className="flex flex-col ml-5 mt-5 mb-2 gap-4">
						<Pressable onPress={() => router.back()}>
							<Text className="text-gray-500 font-bold text-sm">
								BACK
							</Text>
						</Pressable>
						<Text className="text-4xl text-[#ff2056] font-playfair-semibold mt-3 mb-4">
							Manage Account
						</Text>
						<Text className="font-bold text-gray-800">
							CONTACT INFO
						</Text>
					</View>
					<Separator className="my-1 bg-gray-300" />
					<View className="flex flex-col gap-2 mx-5 mt-6">
						<Text className="text-xl font-semibold text-black font-playfair">
							EMAIL
						</Text>
						<Input
							placeholder="Email"
							value={email}
							onChangeText={setEmail}
							autoCapitalize="none"
							autoComplete="email"
							keyboardType="email-address"
							className="bg-white border-0 text-black min-h-[60px] justify-center border-b border-gray-300"
						/>
						<Button
							className="w-full bg-[#ff2056] rounded-xl mt-10 items-center justify-center"
							size="lg"
							onPress={() => {
								updateEmailMutation(email);
							}}
							disabled={!validCheck || isPending}
						>
							<Text className="font-semibold text-2xl text-white font-poppins">
								{isPending ? 'SAVING...' : 'SAVE CHANGES'}
							</Text>
						</Button>
					</View>
				</View>
				<View className="flex flex-col">
					<Link href="/change-password" asChild>
						<Pressable className="flex flex-row justify-between items-center border-t p-5 border-gray-300">
							<Text className="text-black text-lg">
								Change Password
							</Text>
							<ChevronRight size={24} color="black" />
						</Pressable>
					</Link>
					<Separator className="bg-gray-300" />
					<Link href="/delete-account" asChild>
						<Pressable className="flex flex-row justify-between items-center mb-4 border-b p-5 border-gray-300">
							<Text className="text-black text-lg">
								Delete Account
							</Text>
							<ChevronRight size={24} color="black" />
						</Pressable>
					</Link>
				</View>
			</View>
		</SafeAreaView>
	);
}
