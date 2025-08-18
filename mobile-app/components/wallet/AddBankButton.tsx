import { Text } from 'react-native';
import { Button } from '@/components/ui/button';
import { getPlaidLinkToken, checkLinkSession } from '@/services/plaid';
import { useMutation } from '@tanstack/react-query';
import { LinkSuccess, create, open } from 'react-native-plaid-link-sdk';
import { devEnv } from '@/lib/utils';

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
			await checkLinkSession(success.metadata, success.publicToken);
			onSuccess();
		} catch (error) {
			if (devEnv()) {
				console.error('Error checking link session:', error);
			}
		}
	};

	const handleClick = async () => {
		try {
			const token = await fetchLinkToken();
			if (!token) return;
			create({ token });
			open({ onSuccess: handleSuccess });
		} catch (error) {
			if (devEnv()) {
				console.error('Error opening link:', error);
			}
		}
	};

	return (
		<Button
			onPress={handleClick}
			className="mt-10 bg-[#ff2056] rounded-3xl mb-10 p-2 mx-5 min-h-[50px]"
			disabled={isPending || loading}
		>
			<Text className="text-white text-xl font-poppins-medium text-center">
				{isPending || loading
					? 'Connecting to bank...'
					: 'Add bank account'}
			</Text>
		</Button>
	);
}
