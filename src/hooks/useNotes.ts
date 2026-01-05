import { useState, useCallback, useEffect } from 'react';
import { Note } from '@/types/notes';

const STORAGE_KEY = 'smart-clip-notes';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved).map((n: any) => ({
          ...n,
          createdAt: new Date(n.createdAt),
        }));
      } catch {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const addNote = useCallback((timestamp: number, text: string) => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      timestamp,
      text,
      createdAt: new Date(),
    };
    setNotes(prev => [...prev, newNote].sort((a, b) => a.timestamp - b.timestamp));
    return newNote;
  }, []);

  const updateNote = useCallback((id: string, text: string) => {
    setNotes(prev => prev.map(note => 
      note.id === id ? { ...note, text } : note
    ));
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  }, []);

  const clearNotes = useCallback(() => {
    setNotes([]);
  }, []);

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    clearNotes,
  };
}
