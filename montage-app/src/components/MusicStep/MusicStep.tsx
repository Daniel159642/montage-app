import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Play, Pause, Music, Heart } from 'lucide-react';
import { Track } from '../../types';
import { RECOMMENDED_TRACKS } from '../../utils/constants';
import { spotifyService } from '../../services/spotifyService';

interface MusicStepProps {
  onComplete: (selectedTrack: Track) => void;
}

export const MusicStep: React.FC<MusicStepProps> = ({ onComplete }) => {
  const [selectedOption, setSelectedOption] = useState<'recommended' | 'search'>('recommended');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Track[]>([]);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioElement) {
        audioElement.pause();
        audioElement.src = '';
      }
    };
  }, [audioElement]);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results = await spotifyService.searchTracks(query, 10);
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handlePlayPreview = (track: Track) => {
    if (!track.previewUrl) return;

    if (audioElement) {
      audioElement.pause();
    }

    const audio = new Audio(track.previewUrl);
    audio.addEventListener('ended', () => setCurrentlyPlaying(null));
    audio.play();
    setAudioElement(audio);
    setCurrentlyPlaying(track.id);
  };

  const handleStopPreview = () => {
    if (audioElement) {
      audioElement.pause();
      audioElement.src = '';
    }
    setCurrentlyPlaying(null);
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTrackSelect = (track: Track) => {
    setSelectedTrack(track);
    handleStopPreview();
  };

  const handleComplete = () => {
    if (selectedTrack) {
      handleStopPreview();
      onComplete(selectedTrack);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto p-6"
    >
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Choose Your Music
        </h1>
        <p className="text-lg text-gray-600">
          Select the perfect soundtrack for your montage
        </p>
      </div>

      {/* Option Tabs */}
      <div className="flex justify-center mb-8">
        <div className="bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setSelectedOption('recommended')}
            className={`px-6 py-3 rounded-md font-medium transition-all ${
              selectedOption === 'recommended'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Heart className="w-5 h-5 inline mr-2" />
            Recommended
          </button>
          <button
            onClick={() => setSelectedOption('search')}
            className={`px-6 py-3 rounded-md font-medium transition-all ${
              selectedOption === 'search'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Search className="w-5 h-5 inline mr-2" />
            Search
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {selectedOption === 'search' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for songs, artists, or albums..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                handleSearch(e.target.value);
              }}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </motion.div>
      )}

      {/* Tracks Grid */}
      <div className="mb-8">
        <AnimatePresence mode="wait">
          {selectedOption === 'recommended' ? (
            <motion.div
              key="recommended"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {RECOMMENDED_TRACKS.map((track) => (
                <TrackCard
                  key={track.id}
                  track={track}
                  isSelected={selectedTrack?.id === track.id}
                  isPlaying={currentlyPlaying === track.id}
                  onSelect={handleTrackSelect}
                  onPlay={handlePlayPreview}
                  onStop={handleStopPreview}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="search"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {isSearching ? (
                <div className="text-center py-12">
                  <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-gray-600">Searching for tracks...</p>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {searchResults.map((track) => (
                    <TrackCard
                      key={track.id}
                      track={track}
                      isSelected={selectedTrack?.id === track.id}
                      isPlaying={currentlyPlaying === track.id}
                      onSelect={handleTrackSelect}
                      onPlay={handlePlayPreview}
                      onStop={handleStopPreview}
                    />
                  ))}
                </div>
              ) : searchQuery ? (
                <div className="text-center py-12">
                  <Music className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No tracks found</p>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Search for your favorite tracks</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleComplete}
          disabled={!selectedTrack}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Montage Creation
        </motion.button>
      </div>
    </motion.div>
  );
};

interface TrackCardProps {
  track: Track;
  isSelected: boolean;
  isPlaying: boolean;
  onSelect: (track: Track) => void;
  onPlay: (track: Track) => void;
  onStop: () => void;
}

const TrackCard: React.FC<TrackCardProps> = ({
  track,
  isSelected,
  isPlaying,
  onSelect,
  onPlay,
  onStop
}) => {
  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`card cursor-pointer transition-all ${
        isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : ''
      }`}
      onClick={() => onSelect(track)}
    >
      <div className="flex items-start space-x-4">
        <div className="relative">
          {track.albumArt ? (
            <img
              src={track.albumArt}
              alt={track.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
          ) : (
            <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-lg flex items-center justify-center">
              <Music className="w-8 h-8 text-white" />
            </div>
          )}
          
          {track.previewUrl && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                isPlaying ? onStop() : onPlay(track);
              }}
              className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-white" />
              )}
            </button>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{track.name}</h3>
          <p className="text-sm text-gray-600 truncate">{track.artist}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-500">{formatDuration(track.duration)}</span>
            {track.mood && (
              <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                {track.mood}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};







