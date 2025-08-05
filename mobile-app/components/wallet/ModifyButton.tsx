import { Button } from '@/components/ui/button';
import { getPlaidLinkToken, getPlaidAccessToken } from '@/services/plaid';
import { create, open } from 'react-native-plaid-link-sdk';
import { SquarePen } from 'lucide-react-native';
import { devEnv } from '@/lib/utils';

export default function ModifyButton({
	institution_id,
	loading,
	onSuccess,
}: {
	institution_id: string;
	loading: boolean;
	onSuccess: () => void;
}) {
	const handleSuccess = () => {
		onSuccess();
	};

	const onExit = () => {};

	const handleClick = async () => {
		try {
			const access_token = await getPlaidAccessToken(institution_id);
			const link_token = await getPlaidLinkToken(access_token);
			create({ token: link_token });
			open({ onSuccess: handleSuccess, onExit });
		} catch (error) {
			if (devEnv()) {
				console.error('Error modifying bank account:', error);
			}
		}
	};

	return (
		<Button
			variant="link"
			size="icon"
			onPress={handleClick}
			disabled={loading}
		>
			<SquarePen size={20} />
		</Button>
	);
}
