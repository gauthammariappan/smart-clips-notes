export interface Note {
  id: string;
  timestamp: number;
  text: string;
  createdAt: Date;
}

export interface Chapter {
  id: string;
  title: string;
  startTime: number;
  endTime: number;
  summary: string;
  noteIds: string[];
}

export interface VideoState {
  url: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
}
