import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, CheckCircle, Sparkles } from 'lucide-react';
import { ProcessingStatus } from '../../types';
import { PROCESSING_STAGES } from '../../utils/constants';

interface ProcessingStepProps {
  onComplete: (videoUrl: string) => void;
}

export const ProcessingStep: React.FC<ProcessingStepProps> = ({ onComplete }) => {
  const [status, setStatus] = useState<ProcessingStatus>({
    stage: 'processing',
    progress: 0,
    message: 'Processing images...'
  });

  useEffect(() => {
    let currentStageIndex = 0;
    let progressInterval: NodeJS.Timeout;

    const updateProgress = () => {
      const currentStage = PROCESSING_STAGES[currentStageIndex];
      if (!currentStage) return;

      const stageProgress = Math.min(100, (status.progress / 100) * 100);
      const totalProgress = (currentStageIndex * 100 + stageProgress) / PROCESSING_STAGES.length;

      setStatus({
        stage: currentStage.stage as ProcessingStatus['stage'],
        progress: Math.round(totalProgress),
        message: currentStage.message
      });

      if (status.progress >= 100) {
        currentStageIndex++;
        if (currentStageIndex >= PROCESSING_STAGES.length) {
          // Processing complete
          setStatus({
            stage: 'completed',
            progress: 100,
            message: 'Montage created successfully!'
          });
          clearInterval(progressInterval);
          
          // Simulate video generation completion
          setTimeout(() => {
            const mockVideoUrl = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAAIZnJlZQAAAGxtZGF0AAACmwYF//+p3EXpvebZSLeWLNgg2SPu73gyNjQgLSBjb3JlIDE0OCByMjYzOSBhOWE4YzE4IC0gSC4yNjQvTVBFRy00IEFWQyBjb2RlYyAtIENvcHlsZWZ0IDIwMDMtMjAxNSAtIGh0dHA6Ly93d3cudmlkZW9sYW4ub3JnL3gyNjQuaHRtbCAtIG9wdGlvbnM6IGNhYmFjPTEgcmVmPTMgZGVibG9jaz0xOjA6MCBhbmFseXNlPTB4MzoweDExMyBtZT1oZXggc3VibWU9NyBwc3k9MSBwc3lfcmQ9MS4wMDowLjAwIG1peGVkX3JlZj0xIG1lX3JhbmdlPTE2IGNocm9tYV9tZT0xIHRyZWxsaXM9MSA4eDhkY3Q9MSBjcWw9MCBkZWFkem9uZT0yMSwxMSBmYXN0X3Bza2lwPTEgY2hyb21hX3FwX29mZnNldD0tMiB0aHJlYWRzPTYgbG9va2FoZWFkX3RocmVhZHM9MSBzbGljZWRfdGhyZWFkcz0wIG5yPTAgZGVjaW1hdGU9MSBpbnRlcmxhY2VkPTAgYmx1cmF5X2NvbXBhdD0wIGNvbnN0cmFpbmVkX2ludHJhPTAgYmZyYW1lcz0zIGJfcHlyYW1pZD0yIGJfYWRhcHQ9MSBiX2JpYXM9MCBkaXJlY3Q9MSB3ZWlnaHRiPTEgb3Blbl9nb3A9MCB3ZWlnaHRwPTIga2V5aW50PTI1MCBrZXlpbnRfbWluPTEwIHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NDAgcmM9Y3JmIG1idHJlZT0xIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAAAGWWEhAA3//728P4FNjuZQQAAAu5tb292AAAAbG12aGQAAAAAAAAAAAAAAAAAAAPoAAAAZAABAAABAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAB7HRyYWsAAABcdGtoZAAAAAMAAAAAAAAAAAAAAAEAAAAAAAAAZAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAgAAAAIAAAAAACRlZHRzAAAAHGVsc3QAAAAAAAAAAQAAAGQAAAAAAAEAAAAAAZBtZGlhAAAAIG1kaGQAAAAAAAAAAAAAAAAAACgAAAAEAFXEAAAAAAAtaGRscgAAAAAAAAAAc291bgAAAAAAAAAAAAAAAFNvdW5kSGFuZGxlcgAAAAEPbWluZgAAABR2bWhkAAAAAQAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAAA+3N0YmwAAACXc3RzZAAAAAAAAAABAAAAh2F2YzEAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAgACAEgAAABIAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY//8AAAAxYXZjQwFkAAr/4QAYZ2QAFqzZQJgz5bhQAAADAEAAADwPFA8gFAGjQAA';
            onComplete(mockVideoUrl);
          }, 2000);
          return;
        }
        setStatus(prev => ({ ...prev, progress: 0 }));
      } else {
        setStatus(prev => ({ ...prev, progress: prev.progress + 2 }));
      }
    };

    progressInterval = setInterval(updateProgress, 100);

    return () => {
      clearInterval(progressInterval);
    };
  }, [status.progress]);

  const getStageIcon = (stage: ProcessingStatus['stage']) => {
    switch (stage) {
      case 'processing':
        return <Loader2 className="w-8 h-8 animate-spin" />;
      case 'syncing':
        return <Loader2 className="w-8 h-8 animate-spin" />;
      case 'finalizing':
        return <Loader2 className="w-8 h-8 animate-spin" />;
      case 'completed':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      default:
        return <Loader2 className="w-8 h-8 animate-spin" />;
    }
  };

  const getStageColor = (stage: ProcessingStatus['stage']) => {
    switch (stage) {
      case 'processing':
        return 'text-blue-500';
      case 'syncing':
        return 'text-purple-500';
      case 'finalizing':
        return 'text-orange-500';
      case 'completed':
        return 'text-green-500';
      default:
        return 'text-blue-500';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto p-6 text-center"
    >
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Creating Your Montage
        </h1>
        <p className="text-lg text-gray-600">
          This may take a few moments...
        </p>
      </div>

      {/* Progress Circle */}
      <div className="relative mb-8">
        <div className="w-48 h-48 mx-auto relative">
          {/* Background Circle */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            />
            {/* Progress Circle */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ strokeDasharray: "0 283" }}
              animate={{ strokeDasharray: `${(status.progress / 100) * 283} 283` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </svg>
          
          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className={`mb-2 ${getStageColor(status.stage)}`}>
              {getStageIcon(status.stage)}
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {status.progress}%
            </div>
          </div>
        </div>
      </div>

      {/* Status Message */}
      <motion.div
        key={status.message}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h3 className={`text-xl font-semibold mb-2 ${getStageColor(status.stage)}`}>
          {status.message}
        </h3>
        <p className="text-gray-600">
          {status.stage === 'processing' && 'Optimizing and preparing your photos...'}
          {status.stage === 'syncing' && 'Synchronizing photos with your selected music...'}
          {status.stage === 'finalizing' && 'Adding final touches and effects...'}
          {status.stage === 'completed' && 'Your montage is ready!'}
        </p>
      </motion.div>

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-32 h-32 bg-primary-200 rounded-full blur-xl"
          />
        </div>
        <div className="absolute bottom-1/4 right-1/4">
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-40 h-40 bg-secondary-200 rounded-full blur-xl"
          />
        </div>
      </div>

      {/* Processing Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
        {PROCESSING_STAGES.map((stage, index) => (
          <motion.div
            key={stage.stage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className={`p-4 rounded-lg ${
              status.stage === stage.stage
                ? 'bg-primary-50 border-2 border-primary-200'
                : status.progress > (index * 100) / PROCESSING_STAGES.length
                ? 'bg-green-50 border-2 border-green-200'
                : 'bg-gray-50 border-2 border-gray-200'
            }`}
          >
            <div className="flex items-center justify-center mb-2">
              {status.stage === stage.stage ? (
                <Loader2 className="w-5 h-5 animate-spin text-primary-500" />
              ) : status.progress > (index * 100) / PROCESSING_STAGES.length ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
              )}
            </div>
            <h4 className="font-medium text-sm text-gray-900">{stage.message}</h4>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};







