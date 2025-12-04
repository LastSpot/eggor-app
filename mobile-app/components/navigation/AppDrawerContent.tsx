import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import useAuth from '@/hooks/useAuth';
import { capitalizeFirstLetter } from '@/lib/utils';
import { signOut } from '@/services/auth';
import { DrawerContentComponentProps, DrawerContentScrollView } from '@react-navigation/drawer';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import { Pressable, View } from 'react-native';

export default function AppDrawerContent(props: DrawerContentComponentProps) {
	const { user } = useAuth();
	const router = useRouter();

	const handleSignOut = async () => {
		await signOut();
		router.replace('/');
	};

	return (
		<DrawerContentScrollView
			{...props}
			contentContainerStyle={{ flex: 1 }}
		>
			<View className='flex flex-1 flex-col justify-between'>
				<View className='flex flex-col'>
					<View className='mx-2 mb-4 flex flex-row items-center gap-4'>
						<Text className='font-playfair-semibold text-3xl text-black'>
							Hey,{' '}
							{user?.user_metadata?.display_name
								? capitalizeFirstLetter(user.user_metadata.display_name)
								: ''}
						</Text>
					</View>
					<Separator className='my-2 bg-gray-300' />
					<View className='flex flex-col'>
						<Pressable
							onPress={() => router.push('/(pages)/manage-account')}
							className='px-4 py-3'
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
							onPress={() => router.push('/(pages)/payout-account')}
							className='px-4 py-3'
						>
							{({ pressed }) => (
								<Text
									className={`font-playfair-semibold text-2xl ${
										pressed ? 'text-gray-600' : 'text-black'
									}`}
								>
									Payout Account
								</Text>
							)}
						</Pressable>
						<Pressable
							onPress={() => router.push('/(pages)/giftcards')}
							className='px-4 py-3'
						>
							{({ pressed }) => (
								<Text
									className={`font-playfair-semibold text-2xl ${
										pressed ? 'text-gray-600' : 'text-black'
									}`}
								>
									Giftcards
								</Text>
							)}
						</Pressable>
						<Pressable
							onPress={() => WebBrowser.openBrowserAsync('https://eggor.app/contact')}
							className='px-4 py-3'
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
				<View className='flex flex-col justify-end'>
					<Pressable
						onPress={handleSignOut}
						className='px-4 py-3'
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
					<View className='mt-4 flex flex-col gap-2'>
						<View className='mx-4 flex flex-row items-center gap-4'>
							<Pressable
								onPress={() =>
									WebBrowser.openBrowserAsync('https://web.eggor.app/terms')
								}
							>
								<Text className='text-sm text-black'>TERMS</Text>
							</Pressable>
							<Text className='text-sm text-black'>|</Text>
							<Pressable
								onPress={() =>
									WebBrowser.openBrowserAsync('https://web.eggor.app/privacy')
								}
							>
								<Text className='text-sm text-black'>PRIVACY</Text>
							</Pressable>
						</View>
						<View className='mx-4 flex flex-row items-center gap-4'>
							<Text className='text-sm text-black'>Version 1.0.1</Text>
						</View>
					</View>
				</View>
			</View>
		</DrawerContentScrollView>
	);
}
