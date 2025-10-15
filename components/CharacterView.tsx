import React from 'react';
import type { Character } from '../types';
import { ArrowLeftIcon, EditIcon } from './icons';

interface CharacterViewProps {
  character: Character;
  onEdit: (id: string) => void;
  onClose: () => void;
}

export const CharacterView: React.FC<CharacterViewProps> = ({ character, onEdit, onClose }) => {
    return (
        <div className="max-w-4xl mx-auto p-4 sm:p-8">
            <div className="flex justify-between items-center mb-6">
                <button onClick={onClose} className="flex items-center gap-2 text-vault-primary hover:text-white transition-colors">
                    <ArrowLeftIcon className="h-5 w-5"/>
                    Back to Vault
                </button>
                <button onClick={() => onEdit(character.id)} className="flex items-center gap-2 bg-vault-secondary text-white font-bold py-2 px-4 rounded-md hover:bg-vault-primary transition-colors">
                    <EditIcon className="h-5 w-5"/>
                    Edit
                </button>
            </div>

            <article className="bg-vault-bg-light p-6 sm:p-10 rounded-lg shadow-lg">
                <header className="text-center border-b-2 border-vault-secondary pb-6 mb-8">
                    <h1 className="font-serif text-5xl font-bold text-vault-primary tracking-wider">{character.name}</h1>
                </header>
                
                <div className="flex justify-center mb-8">
                    <img src={character.portrait} alt={character.name} className="max-w-sm w-full h-auto object-contain rounded-md shadow-2xl" />
                </div>
                
                <div 
                    className="prose prose-invert max-w-none prose-p:text-vault-text prose-headings:text-vault-primary text-vault-text [&_img]:rounded-md [&_img]:mx-auto"
                    dangerouslySetInnerHTML={{ __html: character.notes }}
                />
            </article>
        </div>
    );
};
