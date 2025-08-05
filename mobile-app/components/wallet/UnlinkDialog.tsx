import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { unlinkBank } from '@/services/plaid';
import { Link2Off } from 'lucide-react-native';
import { Text } from 'react-native';
import { devEnv } from '@/lib/utils';

export default function UnlinkDialog({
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
	const handleUnlink = async () => {
		try {
			setLoading(true);
			await unlinkBank(institution_id);
			onSuccess();
		} catch (error) {
			if (devEnv()) {
				console.error('Error unlinking bank account:', error);
			}
		} finally {
			setLoading(false);
		}
	};

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="link" size="icon" disabled={loading}>
					<Link2Off color="#ff2056" />
				</Button>
			</DialogTrigger>
			<DialogContent className="bg-white">
				<DialogHeader>
					<DialogTitle className="text-lg font-semibold text-[#FF2056]">
						Are you absolutely sure?
					</DialogTitle>
				</DialogHeader>
				<DialogDescription>
					This action cannot be undone. This will remove this bank and
					all of its associated accounts. Furthermore, you will no
					longer receive any rewards using payment methods linked to
					this bank.
				</DialogDescription>
				<DialogFooter>
					<DialogClose asChild>
						<Button
							variant="outline"
							className="bg-white text-black active:bg-white active:text-black"
						>
							<Text className="text-lg font-poppins-medium">
								Cancel
							</Text>
						</Button>
					</DialogClose>
					<DialogClose asChild>
						<Button
							onPress={handleUnlink}
							className="bg-[#FF2056] active:bg-[#FF2056]"
							disabled={loading}
						>
							<Text className="text-white text-lg font-poppins-medium">
								{loading ? 'Unlinking...' : 'Unlink'}
							</Text>
						</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
