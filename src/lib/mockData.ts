import { MusicTrack, Genre } from '@/types';

export const genres: Genre[] = [
  { id: 'pop', name: 'Pop', color: 'from-pink-400 to-rose-500' },
  { id: 'hip-hop', name: 'Hip-Hop', color: 'from-purple-500 to-indigo-600' },
  { id: 'electronic', name: 'Electronic', color: 'from-blue-400 to-cyan-500' },
  { id: 'indie', name: 'Indie', color: 'from-green-400 to-emerald-500' },
  { id: 'rock', name: 'Rock', color: 'from-red-500 to-orange-500' },
  { id: 'r&b', name: 'R&B', color: 'from-violet-500 to-purple-600' },
];

export const musicTracks: MusicTrack[] = [
  // Pop
  {
    id: '1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    genre: 'pop',
    duration: 200,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '2',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    genre: 'pop',
    duration: 203,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '3',
    title: 'Watermelon Sugar',
    artist: 'Harry Styles',
    album: 'Fine Line',
    genre: 'pop',
    duration: 174,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },

  // Hip-Hop
  {
    id: '4',
    title: 'Savage',
    artist: 'Megan Thee Stallion',
    album: 'Suga',
    genre: 'hip-hop',
    duration: 160,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '5',
    title: 'The Box',
    artist: 'Roddy Ricch',
    album: 'Please Excuse Me for Being Antisocial',
    genre: 'hip-hop',
    duration: 196,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '6',
    title: 'Mood',
    artist: '24kGoldn ft. Iann Dior',
    album: 'El Dorado',
    genre: 'hip-hop',
    duration: 140,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },

  // Electronic
  {
    id: '7',
    title: 'Midnight City',
    artist: 'M83',
    album: 'Hurry Up, We\'re Dreaming',
    genre: 'electronic',
    duration: 244,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '8',
    title: 'Strobe',
    artist: 'Deadmau5',
    album: 'For Lack of a Better Name',
    genre: 'electronic',
    duration: 639,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '9',
    title: 'Clarity',
    artist: 'Zedd ft. Foxes',
    album: 'Clarity',
    genre: 'electronic',
    duration: 270,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },

  // Indie
  {
    id: '10',
    title: 'Motion Sickness',
    artist: 'Phoebe Bridgers',
    album: 'Stranger in the Alps',
    genre: 'indie',
    duration: 234,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '11',
    title: 'Kyoto',
    artist: 'Phoebe Bridgers',
    album: 'Punisher',
    genre: 'indie',
    duration: 217,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '12',
    title: 'First Love / Late Spring',
    artist: 'Mitski',
    album: 'Bury Me at Makeout Creek',
    genre: 'indie',
    duration: 274,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },

  // Rock
  {
    id: '13',
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    album: 'A Night at the Opera',
    genre: 'rock',
    duration: 354,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '14',
    title: 'Stairway to Heaven',
    artist: 'Led Zeppelin',
    album: 'Led Zeppelin IV',
    genre: 'rock',
    duration: 482,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '15',
    title: 'Sweet Child O\' Mine',
    artist: 'Guns N\' Roses',
    album: 'Appetite for Destruction',
    genre: 'rock',
    duration: 356,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },

  // R&B
  {
    id: '16',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    genre: 'r&b',
    duration: 200,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '17',
    title: 'Good Days',
    artist: 'SZA',
    album: 'Good Days',
    genre: 'r&b',
    duration: 279,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
  {
    id: '18',
    title: 'Leave The Door Open',
    artist: 'Silk Sonic',
    album: 'An Evening with Silk Sonic',
    genre: 'r&b',
    duration: 248,
    albumArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center',
    previewUrl: '#',
  },
];

export const popularTracks = musicTracks.slice(0, 6);
export const recommendedTracks = musicTracks.slice(6, 12);







