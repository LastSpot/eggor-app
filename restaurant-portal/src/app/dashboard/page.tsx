import { createPortalSessionURL } from '@/services/stripe';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
	const url = await createPortalSessionURL();
	redirect(url);
}
