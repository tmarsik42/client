import { BASE_API_PATH, BASE_URL } from '$lib/utils/constants';
import type { Strapi } from '@strapi/client';
import { strapi } from '@strapi/client';

function createClient(): Strapi {
	const apiToken = import.meta.env.VITE_FULL_ACCESS_TOKEN;

	if (!apiToken) {
		throw new Error('API token not found. Please set FULL_ACCESS_TOKEN in .env');
	}

	const baseURL = `${BASE_URL}${BASE_API_PATH}`;
	return strapi({ baseURL, auth: apiToken });
}

export const strapiClient = createClient();
