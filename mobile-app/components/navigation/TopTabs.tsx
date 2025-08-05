import { withLayoutContext } from 'expo-router';
import type {
	MaterialTopTabNavigationEventMap,
	MaterialTopTabNavigationOptions,
} from '@react-navigation/material-top-tabs';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import {
	type ParamListBase,
	type TabNavigationState,
} from '@react-navigation/native';

const { Navigator } = createMaterialTopTabNavigator();

const MaterialTopTabs = withLayoutContext<
	MaterialTopTabNavigationOptions,
	typeof Navigator,
	TabNavigationState<ParamListBase>,
	MaterialTopTabNavigationEventMap
>(Navigator);

export default function TopTabs() {
	return (
		<MaterialTopTabs
			initialRouteName="purchases"
			screenOptions={{
				tabBarActiveTintColor: '#FF2056',
				tabBarInactiveTintColor: 'grey',
				tabBarStyle: {
					backgroundColor: 'white',
				},
				tabBarLabelStyle: {
					fontSize: 12,
					textTransform: 'uppercase',
					fontWeight: 'bold',
					fontFamily: 'Poppins',
					textAlign: 'center',
					alignSelf: 'center',
				},
				tabBarIndicatorStyle: {
					backgroundColor: '#FF2056',
				},
				// Each tab should take up equal width (since we only have 2)
				tabBarScrollEnabled: false,
				tabBarItemStyle: {
					flex: 1,
					justifyContent: 'center',
					alignItems: 'center',
				},
			}}
		>
			<MaterialTopTabs.Screen
				name="purchases"
				options={{
					title: 'PURCHASES',
				}}
			/>
			<MaterialTopTabs.Screen
				name="checkins"
				options={{
					title: 'CHECK INS',
				}}
			/>
			<MaterialTopTabs.Screen
				name="favorites"
				options={{
					title: 'FAVORITES',
				}}
			/>
		</MaterialTopTabs>
	);
}
