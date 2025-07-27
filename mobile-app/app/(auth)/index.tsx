import { SafeAreaView, Text, ImageBackground } from 'react-native';

const BackgroundImage = require('@/assets/img/dining.png');

export default function WelcomeScreen() {
	return (
		<ImageBackground
			source={BackgroundImage}
			className="flex-1"
			resizeMode="cover"
		>
			<SafeAreaView className="flex flex-col flex-1 justify-center items-center text-white">
				<Text className="text-white text-2xl font-bold">Welcome</Text>
				<Text className="text-white text-2xl font-bold">Welcome</Text>
			</SafeAreaView>
		</ImageBackground>
	);
}
