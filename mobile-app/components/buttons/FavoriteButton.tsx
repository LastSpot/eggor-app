import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react-native';
import { useState } from 'react';
import { Location } from '@/types/Location';
import { useMutation } from '@tanstack/react-query';

export default function FavoriteButton({
	restaurant,
}: {
	restaurant: Location;
}) {
	const [isFavorite, setIsFavorite] = useState(false);

	return (
		<Button
			variant="ghost"
			size="icon"
			className="bg-white rounded-full shadow-sm"
			onPress={() => {
				setIsFavorite(!isFavorite);
			}}
		>
			<Heart size={18} color={isFavorite ? 'red' : 'black'} />
		</Button>
	);
}
