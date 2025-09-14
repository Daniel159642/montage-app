import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadStep } from './components/UploadStep/UploadStep';
import { MusicStep } from './components/MusicStep/MusicStep';
import { ProcessingStep } from './components/ProcessingStep/ProcessingStep';
import { ResultStep } from './components/ResultStep/ResultStep';
import { AppStep, Track } from './types';

function App() {
  const [currentStep, setCurrentStep] = useState<AppStep>('upload');
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>('');

  const handleUploadComplete = () => {
    setCurrentStep('music');
  };

  const handleMusicComplete = (track: Track) => {
    setSelectedTrack(track);
    setCurrentStep('processing');
  };

  const handleProcessingComplete = (url: string) => {
    setVideoUrl(url);
    setCurrentStep('result');
  };

  const handleRestart = () => {
    setCurrentStep('upload');
    setSelectedTrack(null);
    setVideoUrl('');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'upload':
        return <UploadStep onComplete={handleUploadComplete} />;
      case 'music':
        return <MusicStep onComplete={handleMusicComplete} />;
      case 'processing':
        return <ProcessingStep onComplete={handleProcessingComplete} />;
      case 'result':
        return <ResultStep videoUrl={videoUrl} onRestart={handleRestart} />;
      default:
        return <UploadStep onComplete={handleUploadComplete} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Montage</h1>
            </div>
            
            {/* Progress Steps */}
            <div className="hidden md:flex items-center space-x-8">
              {(['upload', 'music', 'processing', 'result'] as AppStep[]).map((step, index) => (
                <div key={step} className="flex items-center">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                    currentStep === step
                      ? 'bg-primary-500 border-primary-500 text-white'
                      : index < ['upload', 'music', 'processing', 'result'].indexOf(currentStep)
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'bg-white border-gray-300 text-gray-500'
                  }`}>
                    {index < ['upload', 'music', 'processing', 'result'].indexOf(currentStep) ? (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <span className="text-sm font-medium">{index + 1}</span>
                    )}
                  </div>
                  {index < 3 && (
                    <div className={`w-12 h-0.5 mx-2 ${
                      index < ['upload', 'music', 'processing', 'result'].indexOf(currentStep)
                        ? 'bg-green-500'
                        : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            <div className="text-sm text-gray-500">
              Step {['upload', 'music', 'processing', 'result'].indexOf(currentStep) + 1} of 4
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>&copy; 2024 Montage. Create beautiful photo montages with music.</p>
            <p className="mt-1">
              Built with React, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
