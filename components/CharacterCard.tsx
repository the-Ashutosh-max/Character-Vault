import React from 'react';
import type { Character } from '../types';

interface CharacterCardProps {
  character: Character;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character, onSelect, onDelete }) => {
    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        onDelete(character.id);
    };

    return (
        <div 
            className="group relative rounded-lg overflow-hidden cursor-pointer aspect-[3/4] bg-vault-bg-light shadow-lg transition-all duration-300 hover:shadow-2xl hover:shadow-vault-primary/20"
            onClick={() => onSelect(character.id)}
        >
            <img src={character.portrait} alt={character.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-serif text-3xl font-bold text-vault-primary tracking-wider drop-shadow-lg">{character.name}</h3>
            </div>
            <button 
                onClick={handleDelete}
                className="absolute top-3 right-3 bg-black/40 text-vault-text-dark rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-600 hover:text-white"
                aria-label="Delete character"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            </button>
        </div>
    );
};
