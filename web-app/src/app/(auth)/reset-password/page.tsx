'use client';

import { Button } from '@/components/ui/button';
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Eye, EyeOff, Loader2, ShieldX, PartyPopper } from 'lucide-react';
import { updatePassword } from '@/lib/auth/actions';

import { useMutation } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

const formSchema = z
	.object({
		newPassword: z
			.string()
			.min(8)
			.regex(
				/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!#%*?&])[A-Za-z\d@$!#%*?&]{8,}$/,
				{
					message:
						'Password must contain at least one uppercase letter, at least one lowercase letter, at least one number, and at least one special character (@$!#%*?&).',
				}
			),
		confirmPassword: z.string().min(8),
	})
	.refine((data) => data.newPassword === data.confirmPassword, {
		message: 'Passwords do not match',
		path: ['confirmPassword'],
	});

export default function ResetPassword() {
	const [ready, setReady] = useState(false);
	const [showPassword, setShowPassword] = useState(false);

	useEffect(() => {
		const hash = window.location.hash;
		const params = new URLSearchParams(hash.substring(1));
		const accessToken = params.get('access_token');
		const refreshToken = params.get('refresh_token');

		if (accessToken && refreshToken) {
			const supabase = createClient();
			supabase.auth.setSession({
				access_token: accessToken,
				refresh_token: refreshToken,
			});
			setReady(true);
		}
	}, []);

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			newPassword: '',
			confirmPassword: '',
		},
	});

	const {
		mutate: update,
		isPending,
		isSuccess,
		isError,
	} = useMutation({
		mutationFn: (values: z.infer<typeof formSchema>) =>
			updatePassword(values.newPassword),
	});

	if (isSuccess) {
		return (
			<div className="flex flex-col items-center text-center h-screen gap-4 mx-10 mt-40">
				<PartyPopper className="h-10 w-10" color="#ff0256" />
				<h1 className="text-lg font-semibold font-poppins text-[#ff0256]">
					Password updated successfully
				</h1>
				<h2 className="text-gray-800 font-poppins">
					You can now login with your new password and close this
					page.
				</h2>
			</div>
		);
	}
	if (isError) {
		return (
			<div className="flex flex-col items-center text-center h-screen gap-4 mx-10 mt-40">
				<ShieldX className="h-10 w-10" color="#ff0256" />
				<h1 className="text-lg font-semibold font-poppins text-[#ff0256]">
					We could not reset your password.
				</h1>
				<h2 className="text-gray-800 font-poppins">
					Please try again later. If the problem persists, contact
					support for assistance.
				</h2>
			</div>
		);
	}

	return (
		<div className="flex justify-center">
			<div className="mx-5 max-w-md w-full">
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit((values) => update(values))}
						className="flex flex-col gap-6  justify-center mt-10 font-poppins "
					>
						<h1 className="text-4xl font-bold font-playfair text-[#ff0256]">
							Reset Your Password
						</h1>
						<FormField
							control={form.control}
							name="newPassword"
							render={({ field }) => (
								<FormItem className="gap-4">
									<FormLabel className="text-gray-500">
										Choose a new password
									</FormLabel>
									<FormControl>
										<div className="relative">
											<Input
												id="newPassword"
												type={
													showPassword
														? 'text'
														: 'password'
												}
												placeholder="Password"
												required
												{...field}
											/>
											<button
												type="button"
												onClick={() =>
													setShowPassword(
														!showPassword
													)
												}
												className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
											>
												{showPassword ? (
													<EyeOff className="h-4 w-4" />
												) : (
													<Eye className="h-4 w-4" />
												)}
											</button>
										</div>
									</FormControl>
									<div className="text-[12px] text-gray-500">
										<span>
											Password must include the following:
										</span>
										<ul>
											<li>At least 1 uppercase letter</li>
											<li>At least 1 lowercase letter</li>
											<li>At least 1 number</li>
											<li>
												At least 1 special character
												(@$!#%*?&)
											</li>
											<li>At least 8 characters</li>
										</ul>
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="confirmPassword"
							render={({ field }) => (
								<FormItem>
									<FormLabel className="text-gray-500">
										Confirm your password
									</FormLabel>
									<FormControl>
										<Input
											id="confirmPassword"
											type="password"
											placeholder="Confirm Password"
											required
											{...field}
										/>
									</FormControl>
									<FormDescription className="text-[12px] text-gray-500">
										Must match the password you above.
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
						<Button
							type="submit"
							className="cursor-pointer w-full p-4 text-lg font-medium mt-4"
							disabled={isPending || !ready}
						>
							{isPending ? (
								<>
									<Loader2 className="h-4 w-4 animate-spin mr-2" />
									UPDATING PASSWORD...
								</>
							) : (
								'UPDATE PASSWORD'
							)}
						</Button>
					</form>
				</Form>
			</div>
		</div>
	);
}
