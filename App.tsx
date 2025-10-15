import React, { useState, useEffect } from 'react';
import type { Character } from './types';
import { CharacterCard } from './components/CharacterCard';
import { CharacterDetail } from './components/CharacterDetail';
import { CharacterView } from './components/CharacterView';
import { PlusIcon } from './components/icons';

const App: React.FC = () => {
    const [characters, setCharacters] = useState<Character[]>(() => {
        try {
            const savedCharacters = localStorage.getItem('character-vault');
            // A simple migration for users who have old data
            if (savedCharacters && savedCharacters.includes('backstory')) {
                 const oldData = JSON.parse(savedCharacters);
                 return oldData.map((char: any) => ({
                    id: char.id,
                    name: char.name,
                    portrait: char.image,
                    notes: `<p>${char.description}</p><p><b>Backstory:</b></p><p>${char.backstory}</p>`,
                 }));
            }
            return savedCharacters ? JSON.parse(savedCharacters) : [];
        } catch (error) {
            console.error("Could not load characters from local storage", error);
            return [];
        }
    });
    
    const [view, setView] = useState<'list' | 'view' | 'edit'>('list');
    const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);

    useEffect(() => {
        try {
            localStorage.setItem('character-vault', JSON.stringify(characters));
        } catch (error) {
            console.error("Could not save characters to local storage", error);
        }
    }, [characters]);

    const handleCreateNew = () => {
        setSelectedCharacterId(null);
        setView('edit');
    };

    const handleViewCharacter = (id: string) => {
        setSelectedCharacterId(id);
        setView('view');
    };
    
    const handleEditCharacter = (id: string) => {
        setSelectedCharacterId(id);
        setView('edit');
    };

    const handleSaveCharacter = (characterData: Omit<Character, 'id'>) => {
        if (selectedCharacterId) {
            setCharacters(chars => 
                chars.map(c => c.id === selectedCharacterId ? { id: c.id, ...characterData } : c)
            );
        } else {
            const newCharacter: Character = {
                id: `char_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                ...characterData,
            };
            setCharacters(chars => [newCharacter, ...chars]);
        }
        setView('list');
        setSelectedCharacterId(null);
    };

    const handleDeleteCharacter = (id: string) => {
        if (window.confirm("Are you sure you want to banish this character forever? This cannot be undone.")) {
            setCharacters(chars => chars.filter(c => c.id !== id));
            if (selectedCharacterId === id) {
                setView('list');
                setSelectedCharacterId(null);
            }
        }
    };

    const handleClose = () => {
        setView('list');
        setSelectedCharacterId(null);
    };

    const currentCharacter = characters.find(c => c.id === selectedCharacterId) || null;

    const renderContent = () => {
        switch (view) {
            case 'view':
                return currentCharacter ? <CharacterView character={currentCharacter} onEdit={handleEditCharacter} onClose={handleClose} /> : null;
            case 'edit':
                return <CharacterDetail character={currentCharacter} onSave={handleSaveCharacter} onClose={handleClose} />;
            case 'list':
            default:
                return (
                    <div className="container mx-auto px-4 py-8">
                        <header className="text-center mb-12">
                            <h1 className="font-serif text-5xl font-bold text-vault-primary">Character Vault</h1>
                            <p className="text-vault-text-dark mt-2">Your personal grimoire of heroes, villains, and legends.</p>
                        </header>
                        {characters.length > 0 ? (
                             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                                {characters.map(char => (
                                    <CharacterCard 
                                        key={char.id} 
                                        character={char} 
                                        onSelect={handleViewCharacter}
                                        onDelete={handleDeleteCharacter}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <h2 className="text-2xl text-vault-text-dark">Your vault is empty.</h2>
                                <p className="mt-2 text-vault-text-dark">Click the button below to forge your first character.</p>
                            </div>
                        )}
                        <div className="fixed bottom-8 right-8">
                            <button onClick={handleCreateNew} className="bg-vault-primary text-vault-bg rounded-full p-4 shadow-lg hover:bg-vault-secondary transition-colors transform hover:scale-110" aria-label="Create new character">
                                <PlusIcon className="h-8 w-8" />
                            </button>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen">
            {renderContent()}
        </div>
    );
};

export default App;
