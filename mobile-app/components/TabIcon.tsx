import { Image } from 'expo-image';

interface IconProps {
	color?: string;
}

export default function Icon({ color }: IconProps) {
	return (
		<Image
			source={require('@/assets/img/EGGOR-ICON-BG-TRANSPARENT.png')}
			style={{
				width: 35,
				height: 35,
				tintColor: color || '#6B7280', // Default gray color when no color provided
			}}
		/>
	);
}
