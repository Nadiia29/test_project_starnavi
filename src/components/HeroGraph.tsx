import { useEffect, useState } from 'react';
import ForceGraph2D, { type GraphData } from 'react-force-graph-2d';
import type { Film, GraphNode, Person, Starship } from '../types';
import { fetchFilm, fetchStarship } from '../api/swapiClient';

interface HeroGraphProps {
	person: Person;
}

const nodeColors: Record<GraphNode['type'], string> = {
	hero: '#FFD700',
	film: '#1E90FF',
	starship: '#32CD32',
};

const HeroGraph: React.FC<HeroGraphProps> = ({ person }) => {
	const [graphData, setGraphData] = useState<GraphData>({ nodes: [], links: [] });
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadGraphData = async () => {
			setLoading(true);
			try {
				const filmPromises = person.films.map((filmId) => fetchFilm(filmId));
				const films = (await Promise.all(filmPromises)).filter((f): f is Film =>
					Boolean(f),
				);

				const personStarshipIds = new Set(person.starships);
				const starshipsToFetch = new Set<string>();
				const filmToStarshipIdsMap = new Map<string, string[]>();

				const nodesMap = new Map<string, GraphNode>();
				const links = [];

				nodesMap.set(person.name, {
					id: person.name,
					name: person.name,
					type: 'hero',
					val: 10,
				});

				for (const film of films) {
					nodesMap.set(film.title, {
						id: film.title,
						name: `🎬 ${film.title}`,
						type: 'film',
						val: 6,
					});
					links.push({ source: person.name, target: film.title });

					const relevantStarshipIds = film.starships.filter((shipId) =>
						personStarshipIds.has(shipId),
					);
					filmToStarshipIdsMap.set(film.title, relevantStarshipIds);
					relevantStarshipIds.forEach((id) => starshipsToFetch.add(id));
				}

				if (starshipsToFetch.size > 0) {
					const starshipPromises = Array.from(starshipsToFetch).map((id) =>
						fetchStarship(id),
					);
					const starships = (await Promise.all(starshipPromises)).filter(
						(s): s is Starship => Boolean(s),
					);

					const starshipIdToNameMap = new Map<string, string>();
					for (const starship of starships) {
						nodesMap.set(starship.name, {
							id: starship.name,
							name: `🚀 ${starship.name}`,
							type: 'starship',
							val: 4,
						});
						starshipIdToNameMap.set(starship.id, starship.name);
					}

					for (const [filmTitle, starshipIds] of filmToStarshipIdsMap.entries()) {
						for (const shipId of starshipIds) {
							const shipName = starshipIdToNameMap.get(shipId);
							if (shipName) {
								links.push({ source: filmTitle, target: shipName });
							}
						}
					}
				}

				setGraphData({ nodes: Array.from(nodesMap.values()), links });
			} catch (error) {
				console.error('❌ Failed to load graph details:', error);
			} finally {
				setLoading(false);
			}
		};

		loadGraphData();
	}, [person]);

	if (loading) {
		return (
			<div className='text-center p-10 text-xl text-yellow-400'>
				🔄 Loading hero details...
			</div>
		);
	}

	return (
		<div className='hero-graph-wrapper'>
			<h2 className='hero-graph-title'>{person.name}</h2>
			<p className='hero-graph-subtitle'>Films and Starships Connection</p>

			<div className='graph-container'>
				<ForceGraph2D
					graphData={graphData}
					nodeLabel='name'
					backgroundColor='#000000'
					linkColor={() => 'rgba(255,255,255,0.2)'}
					nodeCanvasObject={(node, ctx, globalScale) => {
						const typedNode = node as GraphNode;
						const label = typedNode.name;
						const fontSize = 14 / globalScale;
						ctx.font = `${fontSize}px Sans-Serif`;

						const radius = (typedNode.val || 1) * 0.8;
						ctx.fillStyle = nodeColors[typedNode.type] || '#ffffff';
						ctx.beginPath();
						ctx.arc(typedNode.x!, typedNode.y!, radius, 0, 2 * Math.PI, false);
						ctx.fill();

						ctx.textAlign = 'center';
						ctx.textBaseline = 'middle';
						ctx.fillStyle = '#ffffff';
						ctx.fillText(label, typedNode.x!, typedNode.y! + radius + fontSize);
					}}
					linkDirectionalParticles={2}
					linkDirectionalParticleWidth={1.5}
					linkDirectionalParticleSpeed={0.006}
				/>
			</div>
		</div>
	);
};

export default HeroGraph;
