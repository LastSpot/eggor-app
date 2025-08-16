// Minimal app-facing Location/Restaurant types used in mobile UI

export type ImageRef = {
	path: string;
};

export type Location = {
	id: number;
	name: string;
	logo_url: string;
	address: string;
	tags: string[];
	longitude: number;
	latitude: number;
	food_images: ImageRef[];
	atmosphere_images: ImageRef[];
};
