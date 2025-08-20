import { View } from 'react-native';
import { Search, X } from 'lucide-react-native';

import { Input } from '../ui/input';

import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState, useEffect, useRef } from 'react';

export default function SearchBar() {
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
		}, 350);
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
			className="flex flex-row items-center bg-white border-0 shadow-sm rounded-full text-black px-4 py-1 mt-2 justify-between mx-3"
			pointerEvents="auto"
		>
			<Search size={20} color="black" />
			<Input
				placeholder='Try "Chinese" or "Pizza"'
				className="text-black bg-white text-lg font-playfair-semibold"
				style={{ flex: 1, borderWidth: 0 }}
				value={searchText || ''} // Ensure never undefined
				autoComplete="off"
				onChangeText={handleSearchChange}
			/>
			{searchText && (
				<X
					size={20}
					color="black"
					onPress={() => handleSearchChange('')}
					className="mr-2"
					pointerEvents="auto"
				/>
			)}
		</View>
	);
}
