import { Button } from '@/components/ui/button';
import { devEnv } from '@/lib/utils';
import { checkLinkSession, getPlaidLinkToken } from '@/services/plaid';
import { useMutation } from '@tanstack/react-query';
import { Text } from 'react-native';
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
			className='mx-5 mb-10 mt-10 min-h-[50px] rounded-3xl bg-[#ff2056] p-2'
			disabled={isPending || loading}
		>
			<Text className='text-center font-poppins-medium text-xl text-white'>
				{isPending || loading ? 'Connecting to bank...' : 'Add bank account'}
			</Text>
		</Button>
	);
}
