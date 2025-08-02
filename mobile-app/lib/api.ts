import axios, { InternalAxiosRequestConfig } from 'axios';
import { supabase } from './supabase';

const API_BASE_URL = 'https://0b0aafb722f6.ngrok-free.app/';

export const api = axios.create({
	baseURL: API_BASE_URL,
	timeout: 30000, // 30 seconds
	headers: {
		'Content-Type': 'application/json',
	},
});

api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
	const {
		data: { session },
		error,
	} = await supabase.auth.getSession();
	if (error) {
		return Promise.reject(error);
	}
	if (!session?.access_token) {
		const noSessionError = new Error('No active user session found.');
		noSessionError.name = 'No Session Error';
		return Promise.reject(noSessionError);
	}
	config.headers.Authorization = `Bearer ${session?.access_token}`;
	return config;
});
