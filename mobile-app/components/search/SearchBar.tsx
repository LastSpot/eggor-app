import { Search, X } from 'lucide-react-native';
import { View } from 'react-native';

import { Input } from '../ui/input';

import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

export default function SearchBar({ placeholder }: { placeholder?: string }) {
	const { query } = useLocalSearchParams();
	const router = useRouter();
	const [searchText, setSearchText] = useState('');
	const debounceRef = useRef<number | undefined>(undefined);

	// Initialize searchText with the query parameter
	useEffect(() => {
		let initialValue = '';
		if (typeof query === 'string') {
			initialValue = query;
		} else if (Array.isArray(query) && query.length > 0) {
			initialValue = query[0] || '';
		}

		// Defensive check to ensure we never set invalid values
		if (typeof initialValue === 'string') {
			setSearchText(initialValue);
		}
	}, [query]);

	// Update the URL when user types (with debouncing)
	const handleSearchChange = (text: string) => {
		// Defensive check for valid string
		if (typeof text !== 'string') {
			return;
		}

		setSearchText(text);

		// Clear previous timeout
		if (debounceRef.current) {
			clearTimeout(debounceRef.current);
		}

		// Set new timeout to update URL after 350ms of no typing
		debounceRef.current = setTimeout(() => {
			if (text.trim()) {
				router.setParams({ query: text });
			} else {
				router.setParams({ query: '' });
			}
		}, 300);
	};

	// Cleanup timeout on unmount
	useEffect(() => {
		return () => {
			if (debounceRef.current) {
				clearTimeout(debounceRef.current);
			}
		};
	}, []);

	return (
		<View
			className='mx-3 mt-2 flex flex-row items-center justify-between rounded-full border-0 bg-white px-4 py-1 text-black shadow-sm'
			pointerEvents='auto'
		>
			<Search
				size={20}
				color='black'
			/>
			<Input
				placeholder={placeholder || 'Try "Chinese" or "Pizza"'}
				className='bg-white font-playfair-semibold text-lg text-black'
				style={{ flex: 1, borderWidth: 0 }}
				value={searchText || ''} // Ensure never undefined
				autoComplete='off'
				onChangeText={handleSearchChange}
			/>
			{searchText && (
				<X
					size={20}
					color='black'
					onPress={() => handleSearchChange('')}
					className='mr-2'
					pointerEvents='auto'
				/>
			)}
		</View>
	);
}
