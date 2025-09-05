import { signOut } from '@/services/auth';
import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { supabase } from './supabase';
import { devEnv } from './utils';

const API_BASE_URL = devEnv()
	? process.env.EXPO_PUBLIC_API_BASE_URL_DEV
	: process.env.EXPO_PUBLIC_API_BASE_URL_PROD;

export const api = axios.create({
	baseURL: API_BASE_URL,
	timeout: 30000, // 30 seconds
	headers: {
		'Content-Type': 'application/json',
	},
});

api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
	try {
		const {
			data: { session },
			error,
		} = await supabase.auth.getSession();
		if (error || !session?.access_token) {
			// Gracefully proceed without auth header when no valid session exists
			return config;
		}
		config.headers.Authorization = `Bearer ${session.access_token}`;
		return config;
	} catch {
		// On any unexpected error, proceed without auth header to avoid surfacing errors in UI
		return config;
	}
});

api.interceptors.response.use(
	(response) => response,
	async (error: AxiosError) => {
		const status = error.response?.status;
		if (status === 401 || status === 403) {
			// Token invalid or revoked on server; ensure local sign-out
			await signOut();
		}
		return Promise.reject(error);
	},
);
