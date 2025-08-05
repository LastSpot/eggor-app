import { Button } from '@/components/ui/button';
import { getPlaidLinkToken, getPlaidAccessToken } from '@/services/plaid';
import { create, open } from 'react-native-plaid-link-sdk';
import { SquarePen } from 'lucide-react-native';
import { devEnv } from '@/lib/utils';

export default function ModifyButton({
	institution_id,
	loading,
	setLoading,
	onSuccess,
}: {
	institution_id: string;
	loading: boolean;
	setLoading: (loading: boolean) => void;
	onSuccess: () => void;
}) {
	const handleSuccess = () => {
		onSuccess();
		setLoading(false);
	};

	const onExit = () => {
		setLoading(false);
	};

	const handleClick = async () => {
		setLoading(true);
		try {
			const access_token = await getPlaidAccessToken(institution_id);
			const link_token = await getPlaidLinkToken(access_token);
			create({ token: link_token });
			open({ onSuccess: handleSuccess, onExit });
		} catch (error) {
			if (devEnv()) {
				console.error('Error modifying bank account:', error);
			}
		} finally {
			setLoading(false);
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
