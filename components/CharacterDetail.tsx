import React, { useState, useEffect, useRef } from 'react';
import type { Character } from '../types';
import { ArrowLeftIcon } from './icons';

const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
});

interface CharacterDetailProps {
  character: Character | null;
  onSave: (characterData: Omit<Character, 'id'>) => void;
  onClose: () => void;
}

export const CharacterDetail: React.FC<CharacterDetailProps> = ({ character, onSave, onClose }) => {
    const [name, setName] = useState('');
    const [portrait, setPortrait] = useState<string | null>(null);
    const [error, setError] = useState('');
    const notesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (character) {
            setName(character.name);
            setPortrait(character.portrait);
            if (notesRef.current) {
                notesRef.current.innerHTML = character.notes;
            }
        } else {
            // Reset for new character
            setName('');
            setPortrait(null);
            if(notesRef.current) {
                notesRef.current.innerHTML = '';
            }
        }
    }, [character]);

    const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            try {
                const base64Image = await toBase64(e.target.files[0]);
                setPortrait(base64Image);
            } catch (err) {
                setError("Failed to load image preview.");
            }
        }
    };
    
    const handleSave = () => {
        if (!name || !portrait) {
            setError('Name and portrait are required to save.');
            return;
        }
        onSave({
            name,
            portrait,
            notes: notesRef.current?.innerHTML || "",
        });
    };
    
    return (
        <div className="max-w-5xl mx-auto p-4 sm:p-8">
            <button onClick={onClose} className="flex items-center gap-2 text-vault-primary mb-6 hover:text-white transition-colors">
                <ArrowLeftIcon className="h-5 w-5"/>
                Back to Vault
            </button>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                {/* Left Column: Form Inputs */}
                <div className="space-y-6">
                    <h2 className="font-serif text-3xl font-bold text-vault-primary mb-6">{character ? 'Edit Character' : 'Create New Character'}</h2>
                    
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-vault-text-dark mb-1">Character Name</label>
                        <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="w-full bg-vault-bg-light border border-vault-secondary rounded-md p-2 focus:ring-2 focus:ring-vault-primary focus:border-vault-primary transition"/>
                    </div>
                    
                    <div>
                        <label htmlFor="image" className="block text-sm font-medium text-vault-text-dark mb-1">Character Portrait</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-vault-secondary border-dashed rounded-md bg-vault-bg-light">
                            <div className="space-y-1 text-center">
                                {portrait ? (
                                    <img src={portrait} alt="Character preview" className="mx-auto h-48 w-auto object-contain rounded-md"/>
                                ) : (
                                    <svg className="mx-auto h-12 w-12 text-vault-text-dark" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                )}
                                <div className="flex text-sm text-gray-600">
                                    <label htmlFor="file-upload" className="relative cursor-pointer bg-vault-bg font-medium text-vault-primary hover:text-white focus-within:outline-none rounded-md px-1">
                                        <span>Upload a file</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/png, image/jpeg"/>
                                    </label>
                                    <p className="pl-1 text-vault-text-dark">or drag and drop</p>
                                </div>
                                <p className="text-xs text-vault-text-dark">PNG, JPG up to 10MB</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Rich Text Editor */}
                <div className="flex flex-col">
                     <h2 className="font-serif text-3xl font-bold text-vault-primary mb-6">Notes, Story & Ideas</h2>
                     {/* FIX: The `placeholder` attribute is not valid on a div. Replaced with a CSS-based placeholder using a data-attribute and pseudo-elements. */}
                     <div 
                        ref={notesRef}
                        contentEditable
                        suppressContentEditableWarning={true}
                        className="relative prose prose-invert prose-p:text-vault-text prose-headings:text-vault-primary text-vault-text overflow-y-auto w-full h-full min-h-[300px] bg-vault-bg-light border border-vault-secondary rounded-md p-4 focus:ring-2 focus:ring-vault-primary focus:border-vault-primary transition empty:before:content-[attr(data-placeholder)] empty:before:absolute empty:before:left-4 empty:before:top-4 empty:before:text-vault-text-dark empty:before:opacity-50 empty:before:pointer-events-none"
                        data-placeholder="Start writing your character's story here... You can paste images directly into this editor!"
                     >
                     </div>
                     <p className="text-xs text-vault-text-dark mt-2 text-center">You can paste images directly into the editor above.</p>
                </div>
            </div>

            {error && <p className="text-red-400 mt-6 text-center">{error}</p>}
            
            <div className="mt-8 text-center">
                 <button onClick={handleSave} className="bg-green-600 text-white font-bold py-3 px-12 rounded-md hover:bg-green-700 transition-colors">
                    Save Character
                </button>
            </div>
        </div>
    );
};