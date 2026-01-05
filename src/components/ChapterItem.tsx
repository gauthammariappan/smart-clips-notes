import { Clock, FileText } from 'lucide-react';
import { Chapter } from '@/types/notes';
import { formatTimestamp } from '@/utils/time';

interface ChapterItemProps {
  chapter: Chapter;
  index: number;
  onSeek: (time: number) => void;
}

export function ChapterItem({ chapter, index, onSeek }: ChapterItemProps) {
  return (
    <div className="p-4 rounded-lg bg-secondary/30 border border-border/30 space-y-3 animate-slide-in">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-semibold text-primary">{index + 1}</span>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground">{chapter.title}</h3>
          <div className="flex items-center gap-2 mt-1">
            <button
              onClick={() => onSeek(chapter.startTime)}
              className="timestamp-badge hover:bg-primary/25 transition-colors"
            >
              <Clock className="w-3 h-3 mr-1 inline" />
              {formatTimestamp(chapter.startTime)}
            </button>
            <span className="text-muted-foreground">→</span>
            <span className="text-sm text-muted-foreground">
              {formatTimestamp(chapter.endTime)}
            </span>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed pl-11">
        {chapter.summary}
      </p>

      <div className="flex items-center gap-2 pl-11">
        <FileText className="w-3 h-3 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">
          {chapter.noteIds.length} note{chapter.noteIds.length !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  );
}
