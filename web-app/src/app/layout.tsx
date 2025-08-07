import type { Metadata } from 'next';
import { Poppins, Playfair } from 'next/font/google';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { Toaster } from 'sonner';
import { QueryProvider } from '@/components/QueryProvider';

const poppins = Poppins({
	subsets: ['latin'],
	weight: ['400', '500', '600'],
});

const playfair = Playfair({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
	title: 'Eggor',
	description: 'Eggor Cashback for Dining',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<QueryProvider>
			<html lang="en" suppressHydrationWarning>
				<body
					className={`${playfair.className} ${poppins.className}  antialiased`}
				>
					{children}
					<Toaster position="top-center" expand={true} />
					<Analytics />
				</body>
			</html>
		</QueryProvider>
	);
}
