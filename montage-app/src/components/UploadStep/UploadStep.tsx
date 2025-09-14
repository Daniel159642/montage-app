import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, CheckCircle, AlertCircle } from 'lucide-react';
import { Photo } from '../../types';
import { SUPPORTED_IMAGE_TYPES, MAX_FILE_SIZE, MAX_PHOTOS } from '../../utils/constants';

interface UploadStepProps {
  onComplete: () => void;
}

export const UploadStep: React.FC<UploadStepProps> = ({ onComplete }) => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const validateFile = (file: File): string | null => {
    if (!SUPPORTED_IMAGE_TYPES.includes(file.type)) {
      return 'File type not supported. Please upload JPG, PNG, WEBP, or GIF files.';
    }

    if (file.size > MAX_FILE_SIZE) {
      return 'File size too large. Please upload files smaller than 10MB.';
    }

    if (photos.length >= MAX_PHOTOS) {
      return `Maximum ${MAX_PHOTOS} photos allowed.`;
    }

    return null;
  };

  const addPhotos = useCallback(async (files: File[]) => {
    setIsUploading(true);

    try {
      const newPhotos: Photo[] = [];

      for (const file of files) {
        const error = validateFile(file);
        if (error) {
          console.error(error);
          continue;
        }

        const photo: Photo = {
          id: `${Date.now()}-${Math.random()}`,
          file,
          preview: URL.createObjectURL(file),
          name: file.name,
          size: file.size,
          uploadProgress: 0,
          status: 'uploading'
        };

        newPhotos.push(photo);

        // Simulate upload progress
        for (let progress = 0; progress <= 100; progress += 10) {
          await new Promise(resolve => setTimeout(resolve, 50));
          setPhotos(prev => 
            prev.map(p => 
              p.id === photo.id 
                ? { ...p, uploadProgress: progress }
                : p
            )
          );
        }

        // Mark as completed
        setPhotos(prev => 
          prev.map(p => 
            p.id === photo.id 
              ? { ...p, status: 'completed' as const }
              : p
          )
        );
      }

      setPhotos(prev => [...prev, ...newPhotos]);
    } catch (error) {
      console.error('Error uploading photos:', error);
    } finally {
      setIsUploading(false);
    }
  }, [photos.length]);

  const removePhoto = useCallback((photoId: string) => {
    setPhotos(prev => {
      const photo = prev.find(p => p.id === photoId);
      if (photo) {
        URL.revokeObjectURL(photo.preview);
      }
      return prev.filter(p => p.id !== photoId);
    });
  }, []);

  const hasPhotos = photos.length > 0;

  const onDrop = useCallback((acceptedFiles: File[]) => {
    addPhotos(acceptedFiles);
  }, [addPhotos]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.gif']
    },
    multiple: true
  });

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto p-6"
    >
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Upload Your Photos
        </h1>
        <p className="text-lg text-gray-600">
          Drag and drop your photos here to create a beautiful montage
        </p>
      </div>

      {/* Drop Zone */}
      <div
        {...getRootProps()}
        className={`dropzone ${isDragActive ? 'dropzone-active' : ''} mb-8`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center py-12">
          <Upload 
            className={`w-16 h-16 mb-4 ${isDragActive ? 'text-primary-500' : 'text-gray-400'}`}
          />
          <p className="text-xl font-semibold text-gray-700 mb-2">
            {isDragActive ? 'Drop your photos here' : 'Drag & drop photos here'}
          </p>
          <p className="text-gray-500 mb-4">or click to browse files</p>
          <div className="text-sm text-gray-400">
            Supports JPG, PNG, WEBP, GIF • Max 10MB per file • Up to 20 photos
          </div>
        </div>
      </div>

      {/* Uploaded Photos Grid */}
      <AnimatePresence>
        {photos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Uploaded Photos ({photos.length})
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {photos.map((photo) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="relative group"
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={photo.preview}
                      alt={photo.name}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Upload Progress Overlay */}
                    {photo.status === 'uploading' && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <div className="text-white text-center">
                          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                          <div className="text-sm">{photo.uploadProgress}%</div>
                        </div>
                      </div>
                    )}

                    {/* Status Icon */}
                    {photo.status === 'completed' && (
                      <div className="absolute top-2 right-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      </div>
                    )}

                    {/* Remove Button */}
                    <button
                      onClick={() => removePhoto(photo.id)}
                      className="absolute top-2 left-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="mt-2 text-xs text-gray-600 truncate">
                    {photo.name}
                  </div>
                  <div className="text-xs text-gray-400">
                    {formatFileSize(photo.size)}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Buttons */}
      <div className="flex justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onComplete}
          disabled={!hasPhotos || isUploading}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? 'Uploading...' : 'Continue to Music Selection'}
        </motion.button>
      </div>
    </motion.div>
  );
};
