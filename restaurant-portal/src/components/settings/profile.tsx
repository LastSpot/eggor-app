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
import { getProfile, updateProfile } from '@/services/profiles';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { UserPen } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

const formSchema = z.object({
	name: z.string().min(1, {
		message: 'Name is required',
	}),
	cuisine: z.string().min(1, {
		message: 'Cuisine is required',
	}),
	tags: z.string().min(1, {
		message: 'Tags are required',
	}),
});

export default function Profile() {
	const queryClient = useQueryClient();

	const { data, isFetching, refetch } = useQuery({
		queryKey: ['profile'],
		queryFn: getProfile,
	});

	const { mutate, isPending } = useMutation({
		mutationFn: (values: z.infer<typeof formSchema>) =>
			updateProfile(values.name, values.cuisine, values.tags),
		onError: () => {
			toast.error('Error updating profile');
		},
		onSuccess: () => {
			toast.success('Profile updated successfully');
			refetch();
			queryClient.invalidateQueries({ queryKey: ['user'] });
		},
	});

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			cuisine: '',
			tags: '',
		},
	});

	useEffect(() => {
		if (!data) return;
		form.reset({
			// keep existing values unless you want to overwrite them
			...form.getValues(),
			name: data.name ?? '',
			cuisine: data.cuisine ?? '',
			tags: data.tags ?? '',
		});
	}, [data, form]);

	return (
		<div className='w-full'>
			<Card>
				<CardHeader>
					<CardTitle className='flex flex-row items-center gap-2'>
						<UserPen />
						Profile
					</CardTitle>
					<CardDescription>Update your profile information</CardDescription>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form
							onSubmit={form.handleSubmit((values) => mutate(values))}
							className='space-y-4'
						>
							<FormField
								control={form.control}
								name='name'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Name</FormLabel>
										<FormControl>
											<Input
												type='text'
												placeholder='Restaurant Name'
												disabled={isFetching || isPending}
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='cuisine'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Cuisine</FormLabel>
										<FormControl>
											<Input
												placeholder='Cuisine'
												disabled={isFetching || isPending}
												{...field}
											/>
										</FormControl>
										<FormMessage className='whitespace-pre-line' />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='tags'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Tags</FormLabel>
										<FormControl>
											<Input
												placeholder='Tags'
												disabled={isFetching || isPending}
												{...field}
											/>
										</FormControl>
										<FormMessage className='whitespace-pre-line' />
									</FormItem>
								)}
							/>
							<div className='flex justify-end'>
								<Button
									type='submit'
									className='cursor-pointer'
									disabled={isPending || isFetching || !form.formState.isDirty}
								>
									{isPending ? 'Updating profile...' : 'Update profile'}
								</Button>
							</div>
						</form>
					</Form>
				</CardContent>
			</Card>
		</div>
	);
}
