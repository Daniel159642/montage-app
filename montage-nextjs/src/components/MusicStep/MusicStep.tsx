'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Play, Pause, Music, Volume2, CheckCircle } from 'lucide-react';
import { Track } from '@/types';
import { SpotifyService } from '@/services/spotifyService';
import { RECOMMENDED_TRACKS } from '@/utils/constants';

interface MusicStepProps {
  onComplete: (track: Track) => void;
}

export const MusicStep: React.FC<MusicStepProps> = ({ onComplete }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Track[]>([]);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const spotifyService = new SpotifyService();

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results = await spotifyService.searchTracks(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleTrackSelect = (track: Track) => {
    setSelectedTrack(track);
    stopAudio();
  };

  const playPreview = (track: Track) => {
    if (currentlyPlaying === track.id) {
      stopAudio();
      return;
    }

    stopAudio();
    
    if (track.previewUrl) {
      const newAudio = new Audio(track.previewUrl);
      newAudio.addEventListener('ended', () => setCurrentlyPlaying(null));
      newAudio.addEventListener('error', () => setCurrentlyPlaying(null));
      
      newAudio.play().then(() => {
        setCurrentlyPlaying(track.id);
        setAudio(newAudio);
      }).catch(() => {
        setCurrentlyPlaying(null);
      });
    }
  };

  const stopAudio = () => {
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      setAudio(null);
    }
    setCurrentlyPlaying(null);
  };

  const handleContinue = () => {
    if (selectedTrack) {
      stopAudio();
      onComplete(selectedTrack);
    }
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  const displayTracks = searchQuery.trim() ? searchResults : RECOMMENDED_TRACKS;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Choose Your Music
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Select a track to accompany your montage. You can search for specific songs 
          or choose from our recommended playlist.
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-8"
      >
        <div className="relative max-w-md mx-auto">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              handleSearch(e.target.value);
            }}
            placeholder="Search for songs, artists..."
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {isSearching && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Track List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            {searchQuery.trim() ? 'Search Results' : 'Recommended Tracks'}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Music className="w-4 h-4" />
            <span>{displayTracks.length} tracks</span>
          </div>
        </div>

        <div className="space-y-3">
          {displayTracks.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`
                flex items-center p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer
                ${selectedTrack?.id === track.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                }
              `}
              onClick={() => handleTrackSelect(track)}
            >
              {/* Album Art */}
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                {track.albumArt ? (
                  <img
                    src={track.albumArt}
                    alt={track.album}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Music className="w-6 h-6 text-gray-400" />
                  </div>
                )}
              </div>

              {/* Track Info */}
              <div className="flex-1 ml-4 min-w-0">
                <h4 className="font-medium text-gray-900 truncate">{track.name}</h4>
                <p className="text-sm text-gray-600 truncate">{track.artist}</p>
                <p className="text-xs text-gray-500 truncate">{track.album}</p>
              </div>

              {/* Duration */}
              <div className="text-sm text-gray-500 mr-4">
                {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
              </div>

              {/* Play Button */}
              {track.previewUrl && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    playPreview(track);
                  }}
                  className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
                >
                  {currentlyPlaying === track.id ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" />
                  )}
                </button>
              )}

              {/* Selected Indicator */}
              {selectedTrack?.id === track.id && (
                <div className="ml-3">
                  <CheckCircle className="w-6 h-6 text-blue-500" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {displayTracks.length === 0 && !isSearching && (
          <div className="text-center py-12">
            <Music className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No tracks found. Try a different search term.</p>
          </div>
        )}
      </motion.div>

      {/* Selected Track Summary */}
      {selectedTrack && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                {selectedTrack.albumArt ? (
                  <img
                    src={selectedTrack.albumArt}
                    alt={selectedTrack.album}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Music className="w-8 h-8 text-gray-400" />
                  </div>
                )}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{selectedTrack.name}</h4>
                <p className="text-gray-600">{selectedTrack.artist}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Volume2 className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-500">
                    {Math.floor(selectedTrack.duration / 60)}:{(selectedTrack.duration % 60).toString().padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={handleContinue}
              className="btn-primary"
            >
              Continue to Processing
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};