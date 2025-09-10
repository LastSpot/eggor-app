'use client';

import { Home, Settings, TrendingUp } from 'lucide-react';

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
	{
		title: 'Home',
		url: '/home',
		icon: Home,
	},
	{
		title: 'Rates',
		url: '/rates',
		icon: TrendingUp,
	},
	{
		title: 'Settings',
		url: '/settings',
		icon: Settings,
	},
];

export function NavMain() {
	const pathname = usePathname();
	return (
		<SidebarMenu>
			{navItems.map((item) => {
				const active = pathname === item.url || pathname.startsWith(`${item.url}/`);
				return (
					<SidebarMenuItem key={item.title}>
						<SidebarMenuButton
							asChild
							isActive={active}
						>
							<Link href={item.url}>
								<item.icon />
								<span>{item.title}</span>
							</Link>
						</SidebarMenuButton>
					</SidebarMenuItem>
				);
			})}
		</SidebarMenu>
	);
}
