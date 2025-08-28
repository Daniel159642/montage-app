'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Play, Pause, Music, Check } from 'lucide-react';
import { MusicTrack } from '@/types';
import { genres, musicTracks, recommendedTracks } from '@/lib/mockData';

interface MusicSelectorProps {
  selectedMusic: MusicTrack | null;
  onMusicSelected: (music: MusicTrack) => void;
  onDone: () => void;
  canProceed: boolean;
}

export const MusicSelector = ({
  selectedMusic,
  onMusicSelected,
  onDone,
  canProceed,
}: MusicSelectorProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [playingTrack, setPlayingTrack] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'recommended' | 'browse'>('recommended');

  const filteredTracks = useMemo(() => {
    let tracks = musicTracks;

    if (selectedGenre) {
      tracks = tracks.filter(track => track.genre === selectedGenre);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      tracks = tracks.filter(track =>
        track.title.toLowerCase().includes(query) ||
        track.artist.toLowerCase().includes(query) ||
        track.album.toLowerCase().includes(query)
      );
    }

    return tracks;
  }, [searchQuery, selectedGenre]);

  const handlePlayPreview = (trackId: string) => {
    if (playingTrack === trackId) {
      setPlayingTrack(null);
    } else {
      setPlayingTrack(trackId);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleMusicSelect = (track: MusicTrack) => {
    onMusicSelected(track);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          Choose Your Music
        </motion.h1>
        <p className="text-gray-600 text-lg">
          Select the perfect soundtrack for your montage
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="bg-gray-100 rounded-full p-1">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab('recommended')}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
              activeTab === 'recommended'
                ? 'bg-white text-purple-600 shadow-md'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Get Recommended Music
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab('browse')}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
              activeTab === 'browse'
                ? 'bg-white text-purple-600 shadow-md'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Choose Your Own
          </motion.button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'recommended' ? (
          <motion.div
            key="recommended"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                Curated for You
              </h2>
                              <p className="text-gray-600">
                  We&apos;ve selected the perfect tracks for your montage
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedTracks.map((track, index) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative group cursor-pointer rounded-xl overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300 ${
                    selectedMusic?.id === track.id
                      ? 'ring-2 ring-purple-500 scale-105'
                      : 'hover:scale-105'
                  }`}
                  onClick={() => handleMusicSelect(track)}
                >
                  <div className="aspect-square relative">
                    <img
                      src={track.albumArt}
                      alt={track.album}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Play button overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlayPreview(track.id);
                        }}
                        className="w-12 h-12 bg-white/90 text-gray-900 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
                      >
                        {playingTrack === track.id ? (
                          <Pause className="w-5 h-5" />
                        ) : (
                          <Play className="w-5 h-5 ml-1" />
                        )}
                      </motion.button>
                    </div>

                    {/* Selected indicator */}
                    {selectedMusic?.id === track.id && (
                      <div className="absolute top-3 right-3 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center">
                        <Check className="w-5 h-5" />
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 truncate">{track.title}</h3>
                    <p className="text-gray-600 text-sm truncate">{track.artist}</p>
                    <p className="text-gray-500 text-xs truncate">{track.album}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-400">{formatDuration(track.duration)}</span>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full capitalize">
                        {track.genre}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="browse"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            {/* Search and Filters */}
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search for songs, artists, or albums..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              {/* Genre Filters */}
              <div className="flex flex-wrap gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedGenre(null)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedGenre === null
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  All Genres
                </motion.button>
                {genres.map((genre) => (
                  <motion.button
                    key={genre.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedGenre(genre.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      selectedGenre === genre.id
                        ? 'bg-gradient-to-r ' + genre.color + ' text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {genre.name}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Music Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <AnimatePresence>
                {filteredTracks.map((track, index) => (
                  <motion.div
                    key={track.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                    className={`relative group cursor-pointer rounded-xl overflow-hidden bg-white shadow-md hover:shadow-lg transition-all duration-300 ${
                      selectedMusic?.id === track.id
                        ? 'ring-2 ring-purple-500 scale-105'
                        : 'hover:scale-105'
                    }`}
                    onClick={() => handleMusicSelect(track)}
                  >
                    <div className="aspect-square relative">
                      <img
                        src={track.albumArt}
                        alt={track.album}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Play button overlay */}
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlayPreview(track.id);
                          }}
                          className="w-10 h-10 bg-white/90 text-gray-900 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
                        >
                          {playingTrack === track.id ? (
                            <Pause className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4 ml-0.5" />
                          )}
                        </motion.button>
                      </div>

                      {/* Selected indicator */}
                      {selectedMusic?.id === track.id && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </div>

                    <div className="p-3">
                      <h3 className="font-medium text-gray-900 text-sm truncate">{track.title}</h3>
                      <p className="text-gray-600 text-xs truncate">{track.artist}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-400">{formatDuration(track.duration)}</span>
                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full capitalize">
                          {track.genre}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredTracks.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 text-gray-500"
              >
                <Music className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>No tracks found matching your search</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Done Button */}
      {selectedMusic && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onDone}
            disabled={!canProceed}
            className={`px-8 py-4 rounded-full font-medium text-lg transition-all duration-200 ${
              canProceed
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Check className="w-6 h-6 inline mr-2" />
            Done
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};
