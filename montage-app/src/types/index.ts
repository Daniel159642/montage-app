export interface Photo {
  id: string;
  file: File;
  preview: string;
  name: string;
  size: number;
  uploadProgress: number;
  status: 'uploading' | 'completed' | 'error';
}

export interface Track {
  id: string;
  name: string;
  artist: string;
  duration: number;
  previewUrl?: string;
  albumArt?: string;
  genre?: string;
  mood?: string;
}

export interface MontageConfig {
  photos: Photo[];
  selectedTrack: Track;
  transitionType: 'fade' | 'slide' | 'zoom';
  duration: number;
}

export interface ProcessingStatus {
  stage: 'processing' | 'syncing' | 'finalizing' | 'completed';
  progress: number;
  message: string;
}

export interface MontageResult {
  id: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: number;
  downloadUrl: string;
  createdAt: Date;
}

export type AppStep = 'upload' | 'music' | 'processing' | 'result';

export interface SpotifyApiResponse {
  tracks: {
    items: Array<{
      id: string;
      name: string;
      artists: Array<{ name: string }>;
      duration_ms: number;
      preview_url: string;
      album: {
        images: Array<{ url: string }>;
      };
    }>;
  };
}







