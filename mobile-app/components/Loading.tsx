import { Text } from '@/components/ui/text';
import { Loader2 } from 'lucide-react-native';
import { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';

type LoadingProps = {
	size?: number;
	color?: string;
	fullScreen?: boolean;
	message?: string;
};

export default function Loading({
	size = 28,
	color = '#ffffff',
	fullScreen = false,
	message,
}: LoadingProps) {
	const rotation = useRef(new Animated.Value(0)).current;

	useEffect(() => {
		const spinAnimation = Animated.loop(
			Animated.timing(rotation, {
				toValue: 1,
				duration: 900,
				easing: Easing.linear,
				useNativeDriver: true,
			}),
		);

		spinAnimation.start();
		return () => {
			spinAnimation.stop();
		};
	}, [rotation]);

	const spin = rotation.interpolate({
		inputRange: [0, 1],
		outputRange: ['0deg', '360deg'],
	});

	return (
		<View
			className={
				fullScreen ? 'flex-1 items-center justify-center' : 'items-center justify-center'
			}
		>
			<Animated.View style={{ transform: [{ rotate: spin }] }}>
				<Loader2
					size={size}
					color={color}
				/>
			</Animated.View>
			{message ? <Text className='mt-2 text-base text-gray-500'>{message}</Text> : null}
		</View>
	);
}
