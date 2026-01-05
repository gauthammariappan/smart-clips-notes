import { useState } from 'react';
import { Play, Link, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useYouTubePlayer } from '@/hooks/useYouTubePlayer';
import { extractYouTubeId, formatTimestamp } from '@/utils/time';

interface VideoPlayerProps {
  onTimeUpdate: (time: number) => void;
  seekTo: (time: number) => void;
  currentTime: number;
}

export function VideoPlayer({ onTimeUpdate, seekTo: externalSeekTo, currentTime }: VideoPlayerProps) {
  const [url, setUrl] = useState('');
  const [videoId, setVideoId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const { containerRef, isReady, isPlaying, duration, seekTo } = useYouTubePlayer({
    videoId,
    onTimeUpdate,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYouTubeId(url);
    if (id) {
      setVideoId(id);
      setError('');
    } else {
      setError('Please enter a valid YouTube URL');
    }
  };

  if (!videoId) {
    return (
      <div className="glass-panel h-full flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-md space-y-6 animate-fade-in">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Play className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold">Load a Video</h2>
            <p className="text-muted-foreground">
              Paste a YouTube URL to start taking timestamped notes
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Link className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="https://youtube.com/watch?v=..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="pl-11 h-12 bg-secondary/50 border-border/50 focus:border-primary"
              />
            </div>
            {error && <p className="text-destructive text-sm">{error}</p>}
            <Button type="submit" className="w-full h-12" size="lg">
              Load Video
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel h-full flex flex-col overflow-hidden">
      <div className="flex-1 bg-[hsl(var(--video-bg))] relative">
        {!isReady && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        )}
        <div ref={containerRef} className="w-full h-full" />
      </div>
      
      <div className="p-4 border-t border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="timestamp-badge">
            {formatTimestamp(currentTime)}
          </span>
          <span className="text-sm text-muted-foreground">
            / {formatTimestamp(duration)}
          </span>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => setVideoId(null)}
          className="text-muted-foreground hover:text-foreground"
        >
          Change Video
        </Button>
      </div>
    </div>
  );
}
