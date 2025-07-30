import { View, Modal, Pressable } from 'react-native';
import { useCallback, useState } from 'react';
import RestaurantModalContent from './RestaurantModalContent';
import { ChevronDown, Share, Heart } from 'lucide-react-native';
import { Button } from '@/components/ui/button';
import RestaurantDisplayCard from './RestaurantDisplayCard';

export default function RestaurantModal({ restaurant }: { restaurant: any }) {
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [isFavorite, setIsFavorite] = useState(false);
	const [isCheckedIn, setIsCheckedIn] = useState(false);

	const handleCheckIn = useCallback(() => {
		setIsCheckedIn(true);
	}, []);

	return (
		<View className="flex-1 bg-white">
			<Modal
				animationType="slide"
				transparent={false}
				visible={isModalVisible}
				presentationStyle="pageSheet"
				onRequestClose={() => setIsModalVisible(false)}
			>
				<View className="absolute flex-row justify-between mt-6 px-4 z-10 gap-4 w-full">
					<Button
						variant="ghost"
						size="icon"
						className="bg-white rounded-full shadow-sm"
						onPress={() => setIsModalVisible(false)}
					>
						<ChevronDown size={14} color="black" />
					</Button>
					<View className="flex-row gap-2">
						<Button
							variant="ghost"
							size="icon"
							className="bg-white rounded-full shadow-sm"
							onPress={() => {
								console.log(
									`Share location ${restaurant.name}`
								);
							}}
						>
							<Share size={14} color="black" />
						</Button>
						<Button
							variant="ghost"
							size="icon"
							className="bg-white rounded-full shadow-sm"
							onPress={() => {
								console.log(
									`Add to favorites ${restaurant.name}`
								);
								setIsFavorite(!isFavorite);
							}}
						>
							<Heart
								size={18}
								color={isFavorite ? 'red' : 'black'}
							/>
						</Button>
					</View>
				</View>
				<RestaurantModalContent
					restaurant={restaurant}
					isCheckedIn={isCheckedIn}
					handleCheckIn={handleCheckIn}
				/>
			</Modal>

			<Pressable onPress={() => setIsModalVisible(true)}>
				<RestaurantDisplayCard
					restaurant={restaurant}
					isCheckedIn={isCheckedIn}
					handleCheckIn={handleCheckIn}
				/>
			</Pressable>
		</View>
	);
}
