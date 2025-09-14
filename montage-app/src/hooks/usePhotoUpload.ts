import { useState, useCallback } from 'react';
import { Photo } from '../types';
import { SUPPORTED_IMAGE_TYPES, MAX_FILE_SIZE, MAX_PHOTOS } from '../utils/constants';

export const usePhotoUpload = () => {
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

  const clearPhotos = useCallback(() => {
    photos.forEach(photo => {
      URL.revokeObjectURL(photo.preview);
    });
    setPhotos([]);
  }, [photos]);

  return {
    photos,
    isUploading,
    addPhotos,
    removePhoto,
    clearPhotos,
    hasPhotos: photos.length > 0
  };
};







