import type { ApiResponse, Film, Starship } from '../types';

const API_URL = 'https://sw-api.starnavi.io';

async function fetchData<T>(endpoint: string): Promise<T | null> {
	try {
		const url = `${API_URL}/${endpoint}`;
		const response = await fetch(url);
		if (!response.ok) {
			console.warn(`⚠️ API returned ${response.status} for ${url}`);
			return null;
		}
		const data: T = await response.json();
		return data;
	} catch (err) {
		console.error('❌ Fetch error:', err);
		return null;
	}
}

export const fetchPeople = (page: number) => fetchData<ApiResponse>(`people/?page=${page}`);
export const fetchFilm = (id: string) => fetchData<Film>(`films/${id}/`);
export const fetchStarship = (id: string) => fetchData<Starship>(`starships/${id}/`);
