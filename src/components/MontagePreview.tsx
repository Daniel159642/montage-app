'use client';

import { motion } from 'framer-motion';
import { Download, Share2, Plus, Play, Heart, MessageCircle } from 'lucide-react';
import { Photo, MusicTrack } from '@/types';

interface MontagePreviewProps {
  photos: Photo[];
  selectedMusic: MusicTrack;
  onReset: () => void;
}

export const MontagePreview = ({ photos, selectedMusic, onReset }: MontagePreviewProps) => {
  const handleDownload = () => {
    // Simulate download
    console.log('Downloading montage...');
  };

  const handleShare = () => {
    // Simulate sharing
    if (navigator.share) {
      navigator.share({
        title: 'My Montage',
        text: 'Check out this amazing montage I created!',
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Your Montage is Ready!
        </h1>
        <p className="text-gray-600 text-lg">
          Relive your memories with the perfect soundtrack
        </p>
      </motion.div>

      {/* Montage Preview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="relative"
      >
        {/* Video Player Placeholder */}
        <div className="relative aspect-video bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl overflow-hidden shadow-2xl">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-24 h-24 bg-white/90 backdrop-blur-sm text-purple-600 rounded-full flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              <Play className="w-12 h-12 ml-2" />
            </motion.button>
          </div>

          {/* Montage Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
            <div className="flex items-center justify-between text-white">
              <div>
                <h3 className="text-lg font-semibold">Your Memories</h3>
                <p className="text-sm opacity-80">{photos.length} photos • {selectedMusic.title}</p>
              </div>
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                  <Heart className="w-5 h-5" />
                  <span className="text-sm">Like</span>
                </button>
                <button className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm">Comment</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Success Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="absolute -top-4 -right-4 w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDownload}
          className="flex-1 sm:flex-none px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <Download className="w-6 h-6" />
          <span>Download</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleShare}
          className="flex-1 sm:flex-none px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <Share2 className="w-6 h-6" />
          <span>Share</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onReset}
          className="flex-1 sm:flex-none px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <Plus className="w-6 h-6" />
          <span>Create Another</span>
        </motion.button>
      </motion.div>

      {/* Montage Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl p-6 shadow-lg"
      >
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Montage Details</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Photos Summary */}
          <div>
            <h4 className="font-medium text-gray-700 mb-3">Photos Used</h4>
            <div className="grid grid-cols-4 gap-2">
              {photos.slice(0, 8).map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="aspect-square rounded-lg overflow-hidden bg-gray-100"
                >
                  <img
                    src={photo.preview}
                    alt={photo.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
              {photos.length > 8 && (
                <div className="aspect-square rounded-lg bg-gray-200 flex items-center justify-center text-gray-500 text-sm font-medium">
                  +{photos.length - 8}
                </div>
              )}
            </div>
            <p className="text-sm text-gray-500 mt-2">{photos.length} photos total</p>
          </div>

          {/* Music Details */}
          <div>
            <h4 className="font-medium text-gray-700 mb-3">Soundtrack</h4>
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
              <img
                src={selectedMusic.albumArt}
                alt={selectedMusic.album}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h5 className="font-semibold text-gray-900">{selectedMusic.title}</h5>
                <p className="text-gray-600">{selectedMusic.artist}</p>
                <p className="text-sm text-gray-500">{selectedMusic.album}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Celebration Message */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
        className="text-center py-8"
      >
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full">
          <span className="text-2xl">🎉</span>
          <span className="text-purple-700 font-medium">
            Congratulations! Your montage has been created successfully.
          </span>
          <span className="text-2xl">🎉</span>
        </div>
      </motion.div>
    </div>
  );
};







