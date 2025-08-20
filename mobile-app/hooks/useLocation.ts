import * as Location from 'expo-location';
import { useCallback, useEffect, useState } from 'react';

export function useLocation() {
	const [permissionStatus, setPermissionStatus] = useState<Location.PermissionStatus | null>(
		null,
	);

	const checkPermissions = useCallback(async () => {
		const { status } = await Location.getForegroundPermissionsAsync();
		setPermissionStatus(status);
		return status;
	}, []);

	const requestPermissions = useCallback(async () => {
		const { status } = await Location.requestForegroundPermissionsAsync();
		setPermissionStatus(status);
		return status;
	}, []);

	useEffect(() => {
		checkPermissions();
	}, [checkPermissions]);

	return { permissionStatus, checkPermissions, requestPermissions };
}
