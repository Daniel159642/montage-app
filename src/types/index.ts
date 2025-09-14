export interface Photo {
  id: string;
  file: File;
  preview: string;
  name: string;
  size: number;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: number;
  albumArt: string;
  previewUrl: string;
}

export interface Genre {
  id: string;
  name: string;
  color: string;
}

export type MontageStep = 'upload' | 'music' | 'creating' | 'result';

export interface MontageState {
  currentStep: MontageStep;
  photos: Photo[];
  selectedMusic: MusicTrack | null;
  isCreating: boolean;
  progress: number;
  isComplete: boolean;
}




