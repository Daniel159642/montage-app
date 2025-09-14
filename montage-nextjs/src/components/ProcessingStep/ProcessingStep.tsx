'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Music, Image, Zap, CheckCircle } from 'lucide-react';
import { VideoService } from '@/services/videoService';
import { PROCESSING_STAGES } from '@/utils/constants';

interface ProcessingStepProps {
  onComplete: (videoUrl: string) => void;
}

export const ProcessingStep: React.FC<ProcessingStepProps> = ({ onComplete }) => {
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string>('');

  const videoService = new VideoService();

  useEffect(() => {
    const processMontage = async () => {
      try {
        // Simulate processing stages
        for (let i = 0; i < PROCESSING_STAGES.length; i++) {
          setCurrentStage(i);
          
          // Simulate stage progress
          for (let stageProgress = 0; stageProgress <= 100; stageProgress += 10) {
            setProgress((i * 100 + stageProgress) / PROCESSING_STAGES.length);
            await new Promise(resolve => setTimeout(resolve, 100));
          }
        }

        // Generate the actual montage
        const result = await videoService.generateMontage({
          photos: [], // This would come from the upload step in a real app
          track: null, // This would come from the music step in a real app
          transitionType: 'fade',
          duration: 30
        });

        setVideoUrl(result.videoUrl);
        setIsComplete(true);
        
        // Wait a moment then complete
        setTimeout(() => {
          onComplete(result.videoUrl);
        }, 1000);
      } catch (error) {
        console.error('Processing failed:', error);
      }
    };

    processMontage();
  }, [onComplete]);

  const getStageIcon = (stageIndex: number) => {
    const icons = [Image, Music, Video, Zap];
    const Icon = icons[stageIndex] || CheckCircle;
    return Icon;
  };

  const getStageColor = (stageIndex: number) => {
    if (stageIndex < currentStage) return 'text-green-500';
    if (stageIndex === currentStage) return 'text-blue-500';
    return 'text-gray-400';
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Creating Your Montage
        </h2>
        <p className="text-lg text-gray-600">
          We're processing your photos and music into a beautiful video montage.
          This may take a few moments...
        </p>
      </motion.div>

      {/* Progress Circle */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex justify-center mb-12"
      >
        <div className="relative w-48 h-48">
          {/* Background Circle */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-gray-200"
            />
            {/* Progress Circle */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              className="text-blue-500"
              style={{
                strokeDasharray: 283, // 2 * π * 45
                strokeDashoffset: 283 - (283 * progress) / 100
              }}
              initial={{ strokeDashoffset: 283 }}
              animate={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </svg>
          
          {/* Progress Text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <motion.div
                key={progress}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-3xl font-bold text-gray-900"
              >
                {Math.round(progress)}%
              </motion.div>
              <div className="text-sm text-gray-500 mt-1">
                {isComplete ? 'Complete!' : 'Processing...'}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Processing Stages */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="space-y-6"
      >
        {PROCESSING_STAGES.map((stage, index) => {
          const Icon = getStageIcon(index);
          const isActive = index === currentStage;
          const isCompleted = index < currentStage;
          const isPending = index > currentStage;

          return (
            <motion.div
              key={stage}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`
                flex items-center p-4 rounded-lg border-2 transition-all duration-300
                ${isActive 
                  ? 'border-blue-500 bg-blue-50 shadow-lg' 
                  : isCompleted 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-200 bg-white'
                }
              `}
            >
              {/* Stage Icon */}
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center mr-4
                ${isActive 
                  ? 'bg-blue-500 text-white' 
                  : isCompleted 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-100 text-gray-400'
                }
              `}>
                {isCompleted ? (
                  <CheckCircle className="w-6 h-6" />
                ) : (
                  <Icon className={`w-6 h-6 ${getStageColor(index)}`} />
                )}
              </div>

              {/* Stage Content */}
              <div className="flex-1">
                <h3 className={`
                  font-semibold text-lg
                  ${isActive ? 'text-blue-900' : isCompleted ? 'text-green-900' : 'text-gray-700'}
                `}>
                  {stage}
                </h3>
                <p className={`
                  text-sm mt-1
                  ${isActive ? 'text-blue-700' : isCompleted ? 'text-green-700' : 'text-gray-500'}
                `}>
                  {isActive 
                    ? 'In progress...' 
                    : isCompleted 
                    ? 'Completed successfully' 
                    : 'Waiting...'
                  }
                </p>
              </div>

              {/* Animated Indicator */}
              {isActive && (
                <div className="flex space-x-1">
                  {[0, 1, 2].map((dot) => (
                    <motion.div
                      key={dot}
                      className="w-2 h-2 bg-blue-500 rounded-full"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: dot * 0.2
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Completion Message */}
      {isComplete && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-8 p-6 bg-green-50 border border-green-200 rounded-lg"
        >
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-green-900 mb-2">
            Montage Complete!
          </h3>
          <p className="text-green-700">
            Your beautiful photo montage is ready. Redirecting to the result page...
          </p>
        </motion.div>
      )}
    </div>
  );
};