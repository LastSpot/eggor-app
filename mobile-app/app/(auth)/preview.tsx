import Map from '@/components/map/Map';
import { getLocations } from '@/services/locations';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { Keyboard, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

export default function PreviewPage() {
	const router = useRouter();

	const { data } = useQuery({
		queryKey: ['locations'],
		queryFn: () => getLocations(),
	});

	return (
		<TouchableWithoutFeedback
			onPress={Keyboard.dismiss}
			accessible={false}
		>
			<View className='flex-1'>
				<Map locations={data || []} />
				<View
					className='absolute left-6 right-0 top-20 z-10'
					pointerEvents='box-none'
				>
					<TouchableOpacity
						className='h-10 w-10 items-center justify-center rounded-xl border-0 bg-white shadow-sm'
						onPress={() => router.push('/')}
					>
						<ChevronLeft
							size={20}
							color='#ff2056'
						/>
					</TouchableOpacity>
				</View>
			</View>
		</TouchableWithoutFeedback>
	);
}
