import { Video, Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 border-b border-border/50 bg-card/50 backdrop-blur-sm flex items-center px-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
          <Video className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-lg font-semibold flex items-center gap-2">
            Smart Clip Notes
            <Sparkles className="w-4 h-4 text-primary" />
          </h1>
          <p className="text-xs text-muted-foreground">
            Timestamped notes to chapters
          </p>
        </div>
      </div>
    </header>
  );
}
