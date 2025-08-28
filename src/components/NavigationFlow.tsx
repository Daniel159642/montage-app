'use client';

import { motion } from 'framer-motion';
import { Camera, Music, Sparkles, CheckCircle } from 'lucide-react';
import { MontageStep } from '@/types';

interface NavigationFlowProps {
  currentStep: MontageStep;
}

const steps = [
  { id: 'upload', label: 'Upload Photos', icon: Camera, color: 'from-blue-500 to-cyan-500' },
  { id: 'music', label: 'Choose Music', icon: Music, color: 'from-purple-500 to-pink-500' },
  { id: 'creating', label: 'Creating', icon: Sparkles, color: 'from-yellow-500 to-orange-500' },
  { id: 'result', label: 'Complete', icon: CheckCircle, color: 'from-green-500 to-emerald-500' },
];

export const NavigationFlow = ({ currentStep }: NavigationFlowProps) => {
  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = step.id === currentStep;
          const isCompleted = index < currentStepIndex;


          return (
            <div key={step.id} className="flex items-center">
              {/* Step Circle */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
                  isCompleted
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                    : isActive
                    ? 'bg-gradient-to-r ' + step.color + ' text-white shadow-lg'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle className="w-6 h-6" />
                ) : (
                  <Icon className="w-6 h-6" />
                )}
                
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-purple-300"
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.2 }}
                    transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                  />
                )}
              </motion.div>

              {/* Step Label */}
              <div className="ml-3">
                <div className={`text-sm font-medium transition-colors duration-300 ${
                  isCompleted
                    ? 'text-green-600'
                    : isActive
                    ? 'text-gray-900'
                    : 'text-gray-500'
                }`}>
                  {step.label}
                </div>
                <div className={`text-xs transition-colors duration-300 ${
                  isCompleted
                    ? 'text-green-500'
                    : isActive
                    ? 'text-gray-600'
                    : 'text-gray-400'
                }`}>
                  {isCompleted ? 'Completed' : isActive ? 'In Progress' : 'Upcoming'}
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 mx-6 h-px bg-gray-200 relative">
                  {isCompleted && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 h-full"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                      style={{ transformOrigin: 'left' }}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile Progress Bar */}
      <div className="mt-6 md:hidden">
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
        <div className="text-center mt-2">
          <span className="text-sm text-gray-600">
            Step {currentStepIndex + 1} of {steps.length}
          </span>
        </div>
      </div>
    </div>
  );
};
