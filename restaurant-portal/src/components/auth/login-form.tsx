'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn, isValidEmail } from '@/lib/utils';
import { login } from '@/services/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

const formSchema = z.object({
	email: z.string().refine(isValidEmail, {
		message: 'Invalid email address',
	}),
	password: z
		.string()
		.min(8, {
			message: 'Password must be at least 8 characters long',
		})
		.regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!#%*?&])[A-Za-z\d@$!#%*?&]{8,}$/, {
			message: `Password must contain the following:
				- At least one uppercase letter,
				- At least one lowercase letter,
				- At least one number,
				- At least one special character(@$!#%*?&).`,
		}),
});

export function LoginForm({ className, ...props }: React.ComponentProps<'div'>) {
	const [showPassword, setShowPassword] = useState(false);

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: '',
			password: '',
		},
	});

	const { mutate, isPending } = useMutation({
		mutationFn: (values: z.infer<typeof formSchema>) => login(values.email, values.password),
		onError: () => {
			toast.error('Login failed');
		},
		onMutate: () => {
			form.resetField('password');
		},
	});

	return (
		<div
			className={cn('flex flex-col gap-6', className)}
			{...props}
		>
			<Card>
				<CardHeader className='text-center'>
					<CardTitle className='text-xl'>Welcome</CardTitle>
					<CardDescription>Login to your Eggor Restaurant Portal account</CardDescription>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form
							onSubmit={form.handleSubmit((values) => mutate(values))}
							className='space-y-8'
						>
							<FormField
								control={form.control}
								name='email'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Email</FormLabel>
										<FormControl>
											<Input
												placeholder='Email'
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='password'
								render={({ field }) => (
									<FormItem>
										<FormLabel>
											<div className='flex w-full flex-row items-center justify-between'>
												<Label>Password</Label>
												<Link
													href='/forgot-password'
													className='text-sm font-normal underline-offset-4 hover:underline'
												>
													Forgot your password?
												</Link>
											</div>
										</FormLabel>
										<FormControl>
											<div className='relative'>
												<Input
													type={showPassword ? 'text' : 'password'}
													placeholder='Password'
													{...field}
												/>
												<Button
													size='icon'
													variant='ghost'
													type='button'
													onClick={() => setShowPassword(!showPassword)}
													className='text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 transform hover:bg-transparent'
												>
													{showPassword ? (
														<EyeOff className='h-4 w-4' />
													) : (
														<Eye className='h-4 w-4' />
													)}
												</Button>
											</div>
										</FormControl>
										<FormMessage className='whitespace-pre-line' />
									</FormItem>
								)}
							/>
							<Button
								type='submit'
								className='w-full cursor-pointer'
								disabled={isPending}
							>
								{isPending ? 'Logging in...' : 'Login'}
							</Button>
						</form>
						<div className='mt-6 text-center text-sm'>
							Don&apos;t have an account?{' '}
							<Link
								href='https://eggor.app/contact'
								className='underline underline-offset-4'
							>
								Register
							</Link>
						</div>
					</Form>
				</CardContent>
			</Card>
			<div className='text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4'>
				By clicking continue, you agree to our{' '}
				<Link href='https://web.eggor.app/terms'>Terms of Service</Link> and{' '}
				<Link href='https://web.eggor.app/privacy'>Privacy Policy</Link>.
			</div>
		</div>
	);
}
