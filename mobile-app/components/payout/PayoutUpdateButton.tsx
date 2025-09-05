import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { updatePayoutAccount } from '@/services/payout';
import { useMutation } from '@tanstack/react-query';
import { Alert, Linking, View } from 'react-native';

export default function PayoutUpdateButton() {
	const { mutate, isPending } = useMutation({
		mutationFn: updatePayoutAccount,
		onSuccess(data) {
			const handleSuccess = async () => {
				try {
					const supported = await Linking.canOpenURL(data);
					if (!supported) throw new Error('Unsupported URL');
					await Linking.openURL(data);
				} catch {
					Alert.alert('Error opening update account link');
				}
			};
			handleSuccess();
		},
	});

	return (
		<View className='mx-10 flex flex-col gap-4'>
			<Button
				onPress={() => mutate()}
				disabled={isPending}
				className='rounded-3xl bg-[#ff2056]'
			>
				<Text className='text-white'>
					{isPending ? 'Getting information...' : 'Change payout account'}
				</Text>
			</Button>
		</View>
	);
}
