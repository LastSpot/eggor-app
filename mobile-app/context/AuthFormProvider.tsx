import { createContext, useState } from 'react';

export const AuthFormContext = createContext({
	formData: {
		name: '',
		email: '',
		password: '',
	},
	updateFormData: (key: string, value: string) => {},
});

export const AuthFormProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		password: '',
	});

	const updateFormData = (key: string, value: string) => {
		setFormData((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	return (
		<AuthFormContext.Provider value={{ formData, updateFormData }}>
			{children}
		</AuthFormContext.Provider>
	);
};
