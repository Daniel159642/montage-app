export const SUPPORTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif'
];

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_PHOTOS = 20;

export const RECOMMENDED_TRACKS: Array<{
  id: string;
  name: string;
  artist: string;
  duration: number;
  mood: string;
  previewUrl?: string;
}> = [
  {
    id: 'rec1',
    name: 'Happy',
    artist: 'Pharrell Williams',
    duration: 233,
    mood: 'upbeat',
    previewUrl: 'https://p.scdn.co/mp3-preview/1234567890'
  },
  {
    id: 'rec2',
    name: 'Good Vibes',
    artist: 'The Beach Boys',
    duration: 187,
    mood: 'nostalgic',
    previewUrl: 'https://p.scdn.co/mp3-preview/0987654321'
  },
  {
    id: 'rec3',
    name: 'Memories',
    artist: 'Maroon 5',
    duration: 209,
    mood: 'emotional',
    previewUrl: 'https://p.scdn.co/mp3-preview/1122334455'
  },
  {
    id: 'rec4',
    name: 'Adventure',
    artist: 'Imagine Dragons',
    duration: 245,
    mood: 'energetic',
    previewUrl: 'https://p.scdn.co/mp3-preview/5566778899'
  },
  {
    id: 'rec5',
    name: 'Serenity',
    artist: 'Ludovico Einaudi',
    duration: 312,
    mood: 'peaceful',
    previewUrl: 'https://p.scdn.co/mp3-preview/6677889900'
  }
];

export const TRANSITION_TYPES = [
  { value: 'fade', label: 'Fade', description: 'Smooth fade between photos' },
  { value: 'slide', label: 'Slide', description: 'Slide transition effect' },
  { value: 'zoom', label: 'Zoom', description: 'Zoom in/out transitions' }
];

export const PROCESSING_STAGES = [
  { stage: 'processing', message: 'Processing images...', duration: 5000 },
  { stage: 'syncing', message: 'Syncing with music...', duration: 8000 },
  { stage: 'finalizing', message: 'Finalizing montage...', duration: 7000 }
];







