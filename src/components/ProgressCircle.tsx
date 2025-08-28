'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Sparkles, Heart, Star } from 'lucide-react';

interface ProgressCircleProps {
  progress: number;
}

const encouragingMessages = [
  "Gathering your memories...",
  "Adding the perfect soundtrack...",
  "Creating cinematic magic...",
  "Almost there...",
  "Your montage is ready!",
];

const getMessage = (progress: number) => {
  if (progress >= 100) return encouragingMessages[4];
  if (progress >= 80) return encouragingMessages[3];
  if (progress >= 60) return encouragingMessages[2];
  if (progress >= 40) return encouragingMessages[1];
  return encouragingMessages[0];
};

const getIcon = (progress: number) => {
  if (progress >= 100) return <CheckCircle className="w-8 h-8 text-green-500" />;
  if (progress >= 80) return <Star className="w-8 h-8 text-yellow-500" />;
  if (progress >= 60) return <Heart className="w-8 h-8 text-red-500" />;
  if (progress >= 40) return <Sparkles className="w-8 h-8 text-purple-500" />;
  return <Sparkles className="w-8 h-8 text-blue-500" />;
};

export const ProgressCircle = ({ progress }: ProgressCircleProps) => {
  const circumference = 2 * Math.PI * 90; // radius = 90
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="w-full max-w-2xl mx-auto text-center space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Creating Your Montage
        </h1>
        <p className="text-gray-600 text-lg">
          We&apos;re working our magic to bring your memories to life
        </p>
      </motion.div>

      {/* Progress Circle */}
      <div className="relative flex justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* Background circle */}
          <svg className="w-64 h-64 transform -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="90"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200"
            />
            
            {/* Progress circle */}
            <motion.circle
              cx="100"
              cy="100"
              r="90"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-transparent"
              style={{
                strokeDasharray,
                strokeDashoffset,
                stroke: 'url(#gradient)',
                strokeLinecap: 'round',
              }}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
            
            {/* Gradient definition */}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="text-center"
            >
              <div className="mb-2">
                {getIcon(progress)}
              </div>
              <motion.div
                key={Math.floor(progress / 20)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-2xl font-bold text-gray-900"
              >
                {Math.round(progress)}%
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Message */}
      <motion.div
        key={Math.floor(progress / 20)}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center"
      >
        <p className="text-lg text-gray-700 font-medium">
          {getMessage(progress)}
        </p>
      </motion.div>

      {/* Animated dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center space-x-2"
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 bg-purple-500 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>

      {/* Progress bar for mobile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="md:hidden w-full max-w-md mx-auto"
      >
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </div>
        <div className="text-center mt-2">
          <span className="text-sm text-gray-600">{Math.round(progress)}% complete</span>
        </div>
      </motion.div>
    </div>
  );
};
