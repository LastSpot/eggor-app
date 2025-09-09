import { QueryProvider } from '@/components/QueryProvider';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'Restaurant Portal',
	description: 'Restaurant Portal',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<QueryProvider>
			<html
				lang='en'
				suppressHydrationWarning
			>
				<body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
					{children}
					<Toaster
						position='top-center'
						expand={true}
					/>
					<Analytics />
				</body>
			</html>
		</QueryProvider>
	);
}
