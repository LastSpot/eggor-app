import { Button } from '@/components/ui/button';
import { getPlaidLinkToken, successLink } from '@/services/plaid';
import { useMutation } from '@tanstack/react-query';
import { Alert, Text } from 'react-native';
import { LinkSuccess, create, open } from 'react-native-plaid-link-sdk';

export default function AddBankButton({
	onSuccess,
	loading,
}: {
	onSuccess: () => void;
	loading: boolean;
}) {
	const { mutateAsync: fetchLinkToken, isPending } = useMutation({
		mutationFn: () => getPlaidLinkToken(),
	});

	const handleSuccess = async (success: LinkSuccess) => {
		try {
			await successLink(success.metadata, success.publicToken);
			onSuccess();
		} catch {
			Alert.alert('Error with link session');
		}
	};

	const handleClick = async () => {
		try {
			const token = await fetchLinkToken();
			if (!token) return;
			create({ token });
			open({ onSuccess: handleSuccess });
		} catch {
			Alert.alert('Error creating link session');
		}
	};

	return (
		<Button
			onPress={handleClick}
			className='mx-5 mb-10 mt-10 min-h-[50px] rounded-3xl bg-[#ff2056] p-2'
			disabled={isPending || loading}
		>
			<Text className='text-center font-poppins-medium text-xl text-white'>
				{isPending || loading ? 'Connecting to bank...' : 'Add bank account'}
			</Text>
		</Button>
	);
}
