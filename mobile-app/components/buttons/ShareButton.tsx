import { Location } from '@/types/Location';
import * as Clipboard from 'expo-clipboard';
import { Check, Share } from 'lucide-react-native';
import { useState } from 'react';
import { Alert } from 'react-native';
import { Button } from '../ui/button';

export default function ShareButton({ restaurant }: { restaurant: Location }) {
	const [isCopied, setIsCopied] = useState(false);

	const handleShare = async () => {
		const address = encodeURIComponent(`${restaurant.name} ${restaurant.address}`.trim());
		const url = `https://www.google.com/maps/search/?api=1&query=${address}`;
		try {
			await Clipboard.setStringAsync(url);
			setIsCopied(true);
			setTimeout(() => {
				setIsCopied(false);
			}, 10000);
		} catch {
			Alert.alert('Error sharing location');
		}
	};

	return (
		<Button
			variant='ghost'
			size='icon'
			className='rounded-full bg-white shadow-sm active:bg-white'
			onPress={handleShare}
		>
			{isCopied ? (
				<Check
					size={18}
					color='#ff2056'
				/>
			) : (
				<Share
					size={18}
					color='black'
				/>
			)}
		</Button>
	);
}
