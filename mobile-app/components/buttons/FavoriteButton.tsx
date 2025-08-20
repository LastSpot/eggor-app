import { Button } from '@/components/ui/button';
import { Location } from '@/types/Location';
import { Heart } from 'lucide-react-native';
import { useState } from 'react';

export default function FavoriteButton({ restaurant }: { restaurant: Location }) {
	const [isFavorite, setIsFavorite] = useState(false);

	return (
		<Button
			variant="ghost"
			size="icon"
			className="rounded-full bg-white shadow-sm"
			onPress={() => {
				setIsFavorite(!isFavorite);
			}}
		>
			<Heart
				size={18}
				color={isFavorite ? 'red' : 'black'}
			/>
		</Button>
	);
}
