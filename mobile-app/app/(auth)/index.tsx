import { SafeAreaView, ImageBackground, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Link, Redirect } from 'expo-router';
import useAuth from '@/hooks/useAuth';

const BackgroundImage = require('@/assets/img/fine-dining.jpeg');

export default function WelcomeScreen() {
	const { user, initializing } = useAuth();

	if (initializing) {
		return null; // or a loading spinner
	}

	if (user) {
		return <Redirect href="/(tabs)/home" />;
	}

	return (
		<ImageBackground
			source={BackgroundImage}
			className="flex-1"
			resizeMode="cover"
		>
			<SafeAreaView className="flex flex-col flex-1 items-center justify-between text-white font-poppins">
				<View className="flex flex-col mt-20 items-center justify-center">
					<Text className="text-white text-7xl font-bold mb-5">
						EGGOR
					</Text>
					<Text className="text-white text-xl font-bold">
						WHERE GREAT DINING,
					</Text>
					<Text className="text-white text-xl font-bold">
						MEETS GREAT REWARDS
					</Text>
				</View>
				<Link href="/email-register" asChild>
					<Button className="w-[300px] native:!h-auto !h-auto px-5 py-3 items-center justify-center mb-10 active:bg-none bg-white">
						<Text
							className="text-black text-center"
							style={{ lineHeight: 16 }}
						>
							Get Started
						</Text>
					</Button>
				</Link>
			</SafeAreaView>
		</ImageBackground>
	);
}
