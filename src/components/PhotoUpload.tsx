'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Image as ImageIcon, Check, Sparkles, Camera, Zap } from 'lucide-react';
import { Photo } from '@/types';

interface PhotoUploadProps {
  photos: Photo[];
  onPhotosAdded: (files: File[]) => void;
  onPhotoRemoved: (photoId: string) => void;
  onDone: () => void;
  canProceed: boolean;
}

export const PhotoUpload = ({
  photos,
  onPhotosAdded,
  onPhotoRemoved,
  onDone,
  canProceed,
}: PhotoUploadProps) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(true);
    },
    []
  );

  const handleDragLeave = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
    },
    []
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      setIsUploading(true);

      const files = Array.from(e.dataTransfer.files).filter(
        (file) => file.type.startsWith('image/')
      );

      if (files.length > 0) {
        onPhotosAdded(files);
      }

      setTimeout(() => setIsUploading(false), 1000);
    },
    [onPhotosAdded]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []).filter(
        (file) => file.type.startsWith('image/')
      );

      if (files.length > 0) {
        setIsUploading(true);
        onPhotosAdded(files);
        setTimeout(() => setIsUploading(false), 1000);
      }
    },
    [onPhotosAdded]
  );

  const openFileDialog = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-16">
      {/* Header - Horizontal Layout */}
      <div className="text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center space-x-6 mb-8"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Camera className="w-8 h-8 text-white" />
          </div>
          <h1 className="section-title gradient-text">
            Upload Your Memories
          </h1>
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
        </motion.div>
        <p className="hero-subtitle text-gray-600 max-w-4xl mx-auto">
          Drag and drop your favorite photos to create something magical
        </p>
      </div>

      {/* Upload Zone */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        <div
          className={`upload-zone ${
            isDragOver
              ? 'border-purple-400 bg-purple-50 scale-105 shadow-lg'
              : ''
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          <motion.div
            animate={isUploading ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div className="mx-auto w-40 h-40 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center border-2 border-dashed border-blue-200 shadow-lg">
              <motion.div
                animate={isDragOver ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Upload className="w-20 h-20 text-blue-600" />
              </motion.div>
            </div>
            
            <div className="space-y-6">
              <h3 className="section-title text-gray-900">
                {isDragOver ? 'Drop your photos here!' : 'Drag & drop your photos'}
              </h3>
              <p className="body-text text-gray-600">
                or{' '}
                <button
                  onClick={openFileDialog}
                  className="text-blue-600 hover:text-blue-700 font-medium underline hover:no-underline transition-all duration-300"
                >
                  browse files
                </button>
              </p>
            </div>

            <div className="text-gray-500 text-base tracking-wide">
              Supports JPG, PNG, WEBP • Max 10MB per file
            </div>

            {/* Upload Stats */}
            {photos.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 bg-green-50 rounded-2xl border border-green-200"
              >
                <div className="flex items-center justify-center space-x-3 text-green-700">
                  <Check className="w-6 h-6" />
                  <span className="font-medium text-lg">{photos.length} photos ready</span>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Photo Grid and Actions - Horizontal Layout */}
      {photos.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-8"
        >
          {/* Header and Button - Horizontal */}
          <div className="flex items-center justify-between">
            <h3 className="section-title text-gray-900">
              Your Photos ({photos.length})
            </h3>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={onDone}
              disabled={!canProceed}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 text-lg tracking-wide ${
                canProceed
                  ? 'gradient-bg text-white shadow-lg hover:shadow-xl'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Continue to Music Selection
            </motion.button>
          </div>

          {/* Photo Grid - Horizontal Scrolling */}
          <div className="overflow-x-auto">
            <div className="flex space-x-8 min-w-max pb-4">
              <AnimatePresence>
                {photos.map((photo, index) => (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="relative group w-64 h-64 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex-shrink-0"
                  >
                    <img
                      src={photo.preview}
                      alt={photo.name}
                      className="w-full h-full object-cover"
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.8 }}
                      onClick={() => onPhotoRemoved(photo.id)}
                      className="absolute top-3 right-3 w-10 h-10 bg-red-500 bg-opacity-90 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-600 shadow-lg"
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black bg-opacity-50 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-sm truncate tracking-wide">{photo.name}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}

      {/* Empty State */}
      {photos.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center py-20"
        >
          <div className="glass-card p-16 max-w-md mx-auto">
            <ImageIcon className="w-24 h-24 mx-auto mb-8 text-gray-400" />
            <p className="body-text text-gray-600">No photos uploaded yet</p>
            <p className="text-gray-500 text-base mt-3 tracking-wide">Start by dragging some photos above</p>
          </div>
        </motion.div>
      )}
    </div>
  );
};



