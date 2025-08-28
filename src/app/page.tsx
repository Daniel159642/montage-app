'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhotoUpload } from '@/components/PhotoUpload';
import { MusicSelector } from '@/components/MusicSelector';
import { ProgressCircle } from '@/components/ProgressCircle';
import { MontagePreview } from '@/components/MontagePreview';
import { NavigationFlow } from '@/components/NavigationFlow';
import { useMontageFlow } from '@/hooks/useMontageFlow';

export default function Home() {
  const {
    currentStep,
    photos,
    selectedMusic,
    progress,
    addPhotos,
    removePhoto,
    selectMusic,
    nextStep,
    startCreation,
    reset,
    canProceedFromUpload,
    canProceedFromMusic,
  } = useMontageFlow();

  // Auto-start creation when music is selected
  useEffect(() => {
    if (currentStep === 'music' && selectedMusic && canProceedFromMusic) {
      const timer = setTimeout(() => {
        startCreation();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentStep, selectedMusic, canProceedFromMusic, startCreation]);

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'upload':
        return (
          <PhotoUpload
            photos={photos}
            onPhotosAdded={addPhotos}
            onPhotoRemoved={removePhoto}
            onDone={nextStep}
            canProceed={canProceedFromUpload}
          />
        );
      
      case 'music':
        return (
          <MusicSelector
            selectedMusic={selectedMusic}
            onMusicSelected={selectMusic}
            onDone={nextStep}
            canProceed={canProceedFromMusic}
          />
        );
      
      case 'creating':
        return <ProgressCircle progress={progress} />;
      
      case 'result':
        return (
          <MontagePreview
            photos={photos}
            selectedMusic={selectedMusic!}
            onReset={reset}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="py-6 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                Montage
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  App
                </span>
              </h1>
              <p className="text-gray-600 mt-2">
                Transform your photos into beautiful memories
              </p>
            </motion.div>
          </div>
        </header>

        {/* Navigation Flow */}
        {currentStep !== 'upload' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <NavigationFlow currentStep={currentStep} />
          </motion.div>
        )}

        {/* Main Content */}
        <main className="px-4 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderCurrentStep()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="py-8 px-4 mt-16">
          <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
            <p>© 2024 Montage App. Made with ❤️ for creating beautiful memories.</p>
          </div>
        </footer>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
