import { useState, useRef, useEffect } from 'react';
import { Plus, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { formatTimestamp } from '@/utils/time';

interface NoteInputProps {
  currentTime: number;
  onAddNote: (timestamp: number, text: string) => void;
}

export function NoteInput({ currentTime, onAddNote }: NoteInputProps) {
  const [text, setText] = useState('');
  const [capturedTime, setCapturedTime] = useState<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    const timestamp = capturedTime ?? currentTime;
    onAddNote(timestamp, text.trim());
    setText('');
    setCapturedTime(null);
  };

  const handleFocus = () => {
    if (capturedTime === null) {
      setCapturedTime(currentTime);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const displayTime = capturedTime ?? currentTime;

  return (
    <form onSubmit={handleSubmit} className="p-4 border-b border-border/50">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <span className="timestamp-badge">
            {formatTimestamp(displayTime)}
          </span>
          {capturedTime !== null && (
            <span className="text-xs text-muted-foreground">captured</span>
          )}
        </div>
        
        <Textarea
          ref={textareaRef}
          placeholder="Add a note at this timestamp..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          className="min-h-[80px] bg-secondary/30 border-border/50 focus:border-primary resize-none"
        />
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            ⌘ + Enter to save
          </span>
          <Button 
            type="submit" 
            size="sm" 
            disabled={!text.trim()}
            className="gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Note
          </Button>
        </div>
      </div>
    </form>
  );
}
