'use client';

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, X, Image as ImageIcon, CheckCircle } from 'lucide-react';
import { usePhotoUpload } from '@/hooks/usePhotoUpload';
import { SUPPORTED_IMAGE_TYPES, MAX_PHOTOS } from '@/utils/constants';

interface UploadStepProps {
  onComplete: () => void;
}

export const UploadStep: React.FC<UploadStepProps> = ({ onComplete }) => {
  const {
    photos,
    uploadProgress,
    isUploading,
    error,
    addPhotos,
    removePhoto,
    clearError
  } = usePhotoUpload();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    addPhotos(acceptedFiles);
  }, [addPhotos]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': SUPPORTED_IMAGE_TYPES
    },
    multiple: true,
    maxFiles: MAX_PHOTOS
  });

  const handleContinue = () => {
    if (photos.length > 0) {
      onComplete();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Upload Your Photos
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Select up to {MAX_PHOTOS} photos to create your montage. 
          Drag and drop or click to browse.
        </p>
      </motion.div>

      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-8"
      >
        <div
          {...getRootProps()}
          className={`
            relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer
            transition-all duration-200 hover:border-blue-400 hover:bg-blue-50
            ${isDragActive 
              ? 'border-blue-500 bg-blue-50 scale-105' 
              : 'border-gray-300 bg-white'
            }
            ${error ? 'border-red-300 bg-red-50' : ''}
          `}
        >
          <input {...getInputProps()} />
          
          <div className="flex flex-col items-center space-y-4">
            <div className={`
              w-16 h-16 rounded-full flex items-center justify-center
              ${isDragActive ? 'bg-blue-100' : 'bg-gray-100'}
            `}>
              <Upload className={`w-8 h-8 ${isDragActive ? 'text-blue-500' : 'text-gray-400'}`} />
            </div>
            
            <div>
              <p className="text-lg font-medium text-gray-900">
                {isDragActive ? 'Drop photos here' : 'Drag & drop photos here'}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                or click to browse • {SUPPORTED_IMAGE_TYPES.join(', ').toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between"
          >
            <p className="text-red-700">{error}</p>
            <button
              onClick={clearError}
              className="text-red-500 hover:text-red-700"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* Photo Grid */}
      {photos.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Selected Photos ({photos.length}/{MAX_PHOTOS})
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <ImageIcon className="w-4 h-4" />
              <span>Drag to reorder</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {photos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={photo.preview}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Upload Progress */}
                  {photo.uploadProgress < 100 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <div className="text-white text-center">
                        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                        <p className="text-xs">{photo.uploadProgress}%</p>
                      </div>
                    </div>
                  )}

                  {/* Success Checkmark */}
                  {photo.uploadProgress === 100 && (
                    <div className="absolute top-2 right-2">
                      <CheckCircle className="w-5 h-5 text-green-500 bg-white rounded-full" />
                    </div>
                  )}
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removePhoto(photo.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <X className="w-3 h-3" />
                </button>

                {/* Photo Info */}
                <div className="mt-2 text-xs text-gray-500 truncate">
                  {photo.file.name}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Continue Button */}
      {photos.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <button
            onClick={handleContinue}
            disabled={isUploading || photos.some(p => p.uploadProgress < 100)}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUploading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Uploading...</span>
              </div>
            ) : (
              'Continue to Music Selection'
            )}
          </button>
        </motion.div>
      )}
    </div>
  );
};