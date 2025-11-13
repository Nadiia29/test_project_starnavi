import React from 'react';
import type { Person } from '../types';

interface PersonCardProps {
	person: Person;
	onClick: () => void;
}

const PersonCard: React.FC<PersonCardProps> = ({ person, onClick }) => {
	return (
		<div className='card' onClick={onClick}>
			<h2 className='card-title'>{person.name}</h2>
			<p className='card-text'>
				<span className='card-text-label'>Gender:</span> {person.gender}
			</p>
			<p className='card-text'>
				<span className='card-text-label'>Born:</span> {person.birth_year}
			</p>
		</div>
	);
};

export default PersonCard;
