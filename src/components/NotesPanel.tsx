import { FileText } from 'lucide-react';
import { Note } from '@/types/notes';
import { NoteInput } from './NoteInput';
import { NoteItem } from './NoteItem';
import { ScrollArea } from '@/components/ui/scroll-area';

interface NotesPanelProps {
  notes: Note[];
  currentTime: number;
  onAddNote: (timestamp: number, text: string) => void;
  onUpdateNote: (id: string, text: string) => void;
  onDeleteNote: (id: string) => void;
  onSeek: (time: number) => void;
}

export function NotesPanel({
  notes,
  currentTime,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
  onSeek,
}: NotesPanelProps) {
  return (
    <div className="glass-panel h-full flex flex-col">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          <h2 className="font-semibold">Notes</h2>
          <span className="text-sm text-muted-foreground">({notes.length})</span>
        </div>
      </div>

      <NoteInput currentTime={currentTime} onAddNote={onAddNote} />

      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {notes.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No notes yet</p>
              <p className="text-xs mt-1">Add your first note above</p>
            </div>
          ) : (
            notes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onSeek={onSeek}
                onUpdate={onUpdateNote}
                onDelete={onDeleteNote}
              />
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
