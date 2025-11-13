export type Person = {
	id: string;
	name: string;
	gender: string;
	birth_year: string;
	height: string;
	url: string;
	films: string[];
	starships: string[];
};

export type ApiResponse = {
	count: number;
	next: string | null;
	previous: string | null;
	results: Person[];
};

export type Film = {
	id?: number;
	title: string;
	episode_id: number;
	url: string;
	starships: string[];
};

export type Starship = {
	id: string;
	name: string;
	model: string;
	starship_class: string;
	url: string;
};

export interface GraphNode {
	id: string;
	name: string;
	type: 'hero' | 'film' | 'starship';
	val?: number;
	x?: number;
	y?: number;
}

export interface GraphLink {
	source: string;
	target: string;
}

export interface GraphData {
	nodes: GraphNode[];
	links: GraphLink[];
}
