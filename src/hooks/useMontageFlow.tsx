'use client';

import { useState, useCallback } from 'react';
import { MontageState, MontageStep, Photo, MusicTrack } from '@/types';

const initialState: MontageState = {
  currentStep: 'upload',
  photos: [],
  selectedMusic: null,
  isCreating: false,
  progress: 0,
  isComplete: false,
};

export const useMontageFlow = () => {
  const [state, setState] = useState<MontageState>(initialState);

  const addPhotos = useCallback((files: File[]) => {
    const newPhotos: Photo[] = files.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      preview: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
    }));

    setState((prev) => ({
      ...prev,
      photos: [...prev.photos, ...newPhotos],
    }));
  }, []);

  const removePhoto = useCallback((photoId: string) => {
    setState((prev) => ({
      ...prev,
      photos: prev.photos.filter((photo) => photo.id !== photoId),
    }));
  }, []);

  const selectMusic = useCallback((music: MusicTrack) => {
    setState((prev) => ({
      ...prev,
      selectedMusic: music,
    }));
  }, []);

  const nextStep = useCallback(() => {
    setState((prev) => {
      const steps: MontageStep[] = ['upload', 'music', 'creating', 'result'];
      const currentIndex = steps.indexOf(prev.currentStep);
      const nextStep = steps[currentIndex + 1] || prev.currentStep;
      
      return {
        ...prev,
        currentStep: nextStep,
      };
    });
  }, []);

  const startCreation = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isCreating: true,
      currentStep: 'creating',
      progress: 0,
    }));

    // Simulate montage creation progress
    const interval = setInterval(() => {
      setState((prev) => {
        if (prev.progress >= 100) {
          clearInterval(interval);
          return {
            ...prev,
            isCreating: false,
            currentStep: 'result',
            isComplete: true,
          };
        }
        return {
          ...prev,
          progress: prev.progress + Math.random() * 15 + 5,
        };
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  const canProceedFromUpload = state.photos.length > 0;
  const canProceedFromMusic = state.selectedMusic !== null;

  return {
    ...state,
    addPhotos,
    removePhoto,
    selectMusic,
    nextStep,
    startCreation,
    reset,
    canProceedFromUpload,
    canProceedFromMusic,
  };
};




