import React from 'react';
import { View, Pressable } from 'react-native';
import {
	DrawerContentScrollView,
	DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { Text } from '@/components/ui/text';
import { capitalizeFirstLetter } from '@/lib/utils';
import useAuth from '@/hooks/useAuth';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Separator } from '@/components/ui/separator';
import { signOut } from '@/services/auth';
import { useMutation } from '@tanstack/react-query';

export default function AppDrawerContent(props: DrawerContentComponentProps) {
	const { user } = useAuth();
	const router = useRouter();

	const { mutate: signOutMutation } = useMutation({
		mutationFn: signOut,
		onSuccess: () => {
			router.push('/');
		},
	});

	return (
		<DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
			<View className="flex flex-col flex-1 justify-between">
				<View className="flex flex-col">
					<View className="flex flex-row gap-4 items-center mb-4 mx-2">
						<Text className="text-black text-3xl font-playfair-semibold">
							Hey,{' '}
							{user?.user_metadata?.display_name
								? capitalizeFirstLetter(
										user.user_metadata.display_name
								  )
								: ''}
						</Text>
					</View>
					<Separator className="my-2 bg-gray-300" />
					<View className="flex flex-col">
						<Pressable
							onPress={() =>
								router.push('/(pages)/manage-account')
							}
							className="py-3 px-4"
						>
							{({ pressed }) => (
								<Text
									className={`font-playfair-semibold text-2xl ${
										pressed ? 'text-gray-600' : 'text-black'
									}`}
								>
									Manage Account
								</Text>
							)}
						</Pressable>
						<Pressable
							onPress={() =>
								WebBrowser.openBrowserAsync(
									'https://eggor.framer.website/contact'
								)
							}
							className="py-3 px-4"
						>
							{({ pressed }) => (
								<Text
									className={`font-playfair-semibold text-2xl ${
										pressed ? 'text-gray-600' : 'text-black'
									}`}
								>
									Contact Us
								</Text>
							)}
						</Pressable>
					</View>
				</View>
				<View className="flex flex-col justify-end">
					<Pressable
						onPress={() => signOutMutation()}
						className="py-3 px-4"
					>
						{({ pressed }) => (
							<Text
								className={`font-playfair-semibold text-2xl ${
									pressed ? 'text-gray-600' : 'text-black'
								}`}
							>
								Log Out
							</Text>
						)}
					</Pressable>
					<View className="flex flex-col gap-2 mt-4">
						<View className="flex flex-row gap-4 items-center mx-4">
							<Pressable
								onPress={() =>
									WebBrowser.openBrowserAsync(
										'https://web.eggor.app/terms'
									)
								}
							>
								<Text className="text-black text-sm">
									TERMS
								</Text>
							</Pressable>
							<Text className="text-black text-sm">|</Text>
							<Pressable
								onPress={() =>
									WebBrowser.openBrowserAsync(
										'https://web.eggor.app/privacy'
									)
								}
							>
								<Text className="text-black text-sm">
									PRIVACY
								</Text>
							</Pressable>
						</View>
						<View className="flex flex-row gap-4 items-center mx-4">
							<Text className="text-black text-sm">
								Version 1.0.1
							</Text>
						</View>
					</View>
				</View>
			</View>
		</DrawerContentScrollView>
	);
}
