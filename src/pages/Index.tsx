import { useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { VideoPlayer } from '@/components/VideoPlayer';
import { NotesPanel } from '@/components/NotesPanel';
import { ChaptersPanel } from '@/components/ChaptersPanel';
import { useNotes } from '@/hooks/useNotes';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, BookOpen } from 'lucide-react';

const Index = () => {
  const [currentTime, setCurrentTime] = useState(0);
  const [seekToTime, setSeekToTime] = useState<number | null>(null);
  const { notes, addNote, updateNote, deleteNote } = useNotes();

  const handleTimeUpdate = useCallback((time: number) => {
    setCurrentTime(time);
  }, []);

  const handleSeek = useCallback((time: number) => {
    setSeekToTime(time);
    setCurrentTime(time);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 p-4 lg:p-6">
        <div className="h-[calc(100vh-7rem)] grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {/* Video Player */}
          <div className="h-full min-h-[300px] lg:min-h-0">
            <VideoPlayer
              onTimeUpdate={handleTimeUpdate}
              seekTo={handleSeek}
              currentTime={currentTime}
            />
          </div>

          {/* Notes & Chapters Panel */}
          <div className="h-full min-h-[400px] lg:min-h-0">
            <Tabs defaultValue="notes" className="h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-2 bg-card border border-border/50">
                <TabsTrigger value="notes" className="gap-2 data-[state=active]:bg-primary/15">
                  <FileText className="w-4 h-4" />
                  Notes
                </TabsTrigger>
                <TabsTrigger value="chapters" className="gap-2 data-[state=active]:bg-primary/15">
                  <BookOpen className="w-4 h-4" />
                  Chapters
                </TabsTrigger>
              </TabsList>
              
              <div className="flex-1 mt-4 min-h-0">
                <TabsContent value="notes" className="h-full m-0">
                  <NotesPanel
                    notes={notes}
                    currentTime={currentTime}
                    onAddNote={addNote}
                    onUpdateNote={updateNote}
                    onDeleteNote={deleteNote}
                    onSeek={handleSeek}
                  />
                </TabsContent>
                
                <TabsContent value="chapters" className="h-full m-0">
                  <ChaptersPanel
                    notes={notes}
                    onSeek={handleSeek}
                  />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
