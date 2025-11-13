import { useCallback, useEffect, useState } from 'react';
import './App.css';
import { fetchPeople } from './api/swapiClient';
import type { Person } from './types';
import PersonCard from './components/PersonCard';
import HeroGraph from './components/HeroGraph';

const App: React.FC = () => {
	const [people, setPeople] = useState<Person[]>([]);
	const [page, setPage] = useState(1);
	const [hasMore, setHasMore] = useState(true);
	const [loading, setLoading] = useState(false);
	const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

	const loadPeople = useCallback(
		async (currentPage: number) => {
			if (loading || !hasMore) return;
			setLoading(true);

			const data = await fetchPeople(currentPage);

			if (!data || !data.results || data.results.length === 0) {
				setHasMore(false);
				setLoading(false);
				return;
			}

			setPeople((prev) => {
				const existingIds = new Set(prev.map((p) => p.id));
				const newPeople = data.results.filter((p) => !existingIds.has(p.id));
				return [...prev, ...newPeople];
			});

			setHasMore(Boolean(data.next));
			setLoading(false);
		},
		[loading, hasMore],
	);

	useEffect(() => {
		loadPeople(page);
	}, [page]);

	useEffect(() => {
		const handleScroll = () => {
			const nearBottom =
				window.innerHeight + window.scrollY >= document.body.offsetHeight - 500;
			if (nearBottom && !loading && hasMore) {
				setPage((prevPage) => prevPage + 1);
			}
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, [loading, hasMore]);

	if (selectedPerson) {
		return (
			<div className='graph-view-container'>
				<div className='back-button-wrapper'>
					<button onClick={() => setSelectedPerson(null)} className='back-button'>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							width='20'
							height='20'
							viewBox='0 0 20 20'
							fill='currentColor'
						>
							<path
								fillRule='evenodd'
								d='M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z'
								clipRule='evenodd'
							/>
						</svg>
						Back to Heroes
					</button>
				</div>
				<HeroGraph person={selectedPerson} />
			</div>
		);
	}

	return (
		<div className='app-container'>
			<header className='app-header'>
				<h1 className='app-title'>Star Wars Heroes</h1>
				<p className='app-subtitle'>Explore the characters of a galaxy far, far away...</p>
			</header>

			<main>
				<div className='grid-container'>
					{people.map((person) => (
						<PersonCard
							key={person.id}
							person={person}
							onClick={() => setSelectedPerson(person)}
						/>
					))}
				</div>

				{loading && <div className='loader'>🔄 Loading more heroes...</div>}
				{!hasMore && (
					<div className='end-message'>✨ You have reached the end of the galaxy. ✨</div>
				)}
			</main>
		</div>
	);
};

export default App;
