import { Skeleton } from '@/components/ui/skeleton';
import { View } from 'react-native';

export default function RestaurantAtmosphereSkeleton({
	width,
	height,
	borderRadius,
}: {
	width: number;
	height: number;
	borderRadius?: number;
}) {
	return (
		<View
			style={{
				width,
				height,
				borderRadius,
				overflow: 'hidden',
				position: 'absolute',
			}}
		>
			<Skeleton className="w-full h-full" />
		</View>
	);
}
