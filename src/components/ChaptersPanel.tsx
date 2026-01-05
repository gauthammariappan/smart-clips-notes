import { useState } from 'react';
import { Sparkles, Download, Loader2, BookOpen, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Chapter, Note } from '@/types/notes';
import { ChapterItem } from './ChapterItem';
import { formatTimestamp } from '@/utils/time';

interface ChaptersPanelProps {
  notes: Note[];
  onSeek: (time: number) => void;
}

export function ChaptersPanel({ notes, onSeek }: ChaptersPanelProps) {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateChapters = async () => {
    if (notes.length < 2) {
      setError('Add at least 2 notes to generate chapters');
      return;
    }

    setIsGenerating(true);
    setError(null);

    // Simulate AI generation for now - will integrate with Lovable Cloud
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Group notes into logical chapters based on time gaps and content
    const sortedNotes = [...notes].sort((a, b) => a.timestamp - b.timestamp);
    const generatedChapters: Chapter[] = [];
    
    let currentChapter: Note[] = [sortedNotes[0]];
    const timeGapThreshold = 120; // 2 minutes

    for (let i = 1; i < sortedNotes.length; i++) {
      const timeDiff = sortedNotes[i].timestamp - sortedNotes[i - 1].timestamp;
      
      if (timeDiff > timeGapThreshold || currentChapter.length >= 5) {
        // Create chapter from accumulated notes
        generatedChapters.push(createChapter(currentChapter, generatedChapters.length));
        currentChapter = [sortedNotes[i]];
      } else {
        currentChapter.push(sortedNotes[i]);
      }
    }

    // Don't forget the last chapter
    if (currentChapter.length > 0) {
      generatedChapters.push(createChapter(currentChapter, generatedChapters.length));
    }

    setChapters(generatedChapters);
    setIsGenerating(false);
  };

  const createChapter = (chapterNotes: Note[], index: number): Chapter => {
    const startTime = chapterNotes[0].timestamp;
    const endTime = chapterNotes[chapterNotes.length - 1].timestamp + 30;
    
    // Generate title based on first note content
    const firstWords = chapterNotes[0].text.split(' ').slice(0, 5).join(' ');
    const title = `Chapter ${index + 1}: ${firstWords}${chapterNotes[0].text.length > 30 ? '...' : ''}`;
    
    // Create summary from all notes
    const summary = chapterNotes.map(n => n.text).join(' ').slice(0, 150) + '...';

    return {
      id: crypto.randomUUID(),
      title,
      startTime,
      endTime,
      summary,
      noteIds: chapterNotes.map(n => n.id),
    };
  };

  const exportMarkdown = () => {
    let md = '# Video Chapters\n\n';
    
    chapters.forEach((chapter, index) => {
      md += `## ${chapter.title}\n\n`;
      md += `**Timestamps:** ${formatTimestamp(chapter.startTime)} - ${formatTimestamp(chapter.endTime)}\n\n`;
      md += `${chapter.summary}\n\n`;
      md += '---\n\n';
    });

    // Also include all notes
    md += '# All Notes\n\n';
    notes.forEach(note => {
      md += `- **[${formatTimestamp(note.timestamp)}]** ${note.text}\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'video-chapters.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="glass-panel h-full flex flex-col">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Chapters</h2>
          </div>
          
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={generateChapters}
              disabled={isGenerating || notes.length < 2}
              className="gap-2"
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              Generate
            </Button>
            
            {chapters.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                onClick={exportMarkdown}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Export
              </Button>
            )}
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-3">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          {chapters.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No chapters generated yet</p>
              <p className="text-xs mt-1">
                Add notes and click Generate to create chapters
              </p>
            </div>
          ) : (
            chapters.map((chapter, index) => (
              <ChapterItem
                key={chapter.id}
                chapter={chapter}
                index={index}
                onSeek={onSeek}
              />
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
