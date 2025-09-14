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
  { id: 'creating', label: 'Creating', icon: Sparkles, color: 'from-pink-500 to-red-500' },
  { id: 'result', label: 'Complete', icon: CheckCircle, color: 'from-green-500 to-emerald-500' }
];

export const NavigationFlow = ({ currentStep }: NavigationFlowProps) => {
  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  return (
    <div className="w-full max-w-7xl mx-auto mb-16">
      <div className="glass-card p-12">
        {/* Desktop Layout - Horizontal */}
        <div className="hidden md:flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = step.id === currentStep;
            const isCompleted = index < currentStepIndex;

            return (
              <div key={step.id} className="flex items-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className={`relative flex items-center justify-center w-16 h-16 rounded-full transition-all duration-300 ${
                    isCompleted
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                      : isActive
                      ? `bg-gradient-to-r ${step.color} text-white shadow-lg`
                      : 'bg-gray-100 text-gray-400 border border-gray-200'
                  }`}
                >
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <CheckCircle className="w-8 h-8" />
                    </motion.div>
                  ) : (
                    <Icon className="w-8 h-8" />
                  )}
                  
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-blue-300"
                      initial={{ scale: 1 }}
                      animate={{ scale: 1.2 }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
                    />
                  )}
                </motion.div>

                <div className="ml-6 text-center">
                  <div className={`font-semibold transition-colors duration-300 tracking-wide ${
                    isCompleted
                      ? 'text-green-600'
                      : isActive
                      ? 'text-gray-900'
                      : 'text-gray-500'
                  }`}>
                    {step.label}
                  </div>
                  <div className={`text-base transition-colors duration-300 tracking-wide ${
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
                  <div className="flex-1 mx-12 h-px bg-gray-200 relative">
                    {isCompleted && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                      />
                    )}
                    
                    {isCompleted && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="w-3 h-3 bg-green-500 bg-opacity-60 rounded-full mx-2"
                            animate={isCompleted ? { 
                              scale: [1, 1.5, 1],
                              opacity: [0.6, 1, 0.6]
                            } : {}}
                            transition={{ 
                              duration: 1.5, 
                              repeat: Infinity, 
                              delay: i * 0.2 
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Layout - Vertical */}
        <div className="md:hidden">
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = step.id === currentStep;
              const isCompleted = index < currentStepIndex;

              return (
                <div key={step.id} className="flex items-center space-x-4">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
                      isCompleted
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                        : isActive
                        ? `bg-gradient-to-r ${step.color} text-white shadow-lg`
                        : 'bg-gray-100 text-gray-400 border border-gray-200'
                    }`}
                  >
                    {isCompleted ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        <CheckCircle className="w-6 h-6" />
                      </motion.div>
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                    
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-blue-300"
                        initial={{ scale: 1 }}
                        animate={{ scale: 1.2 }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
                      />
                    )}
                  </motion.div>

                  <div className="flex-1">
                    <div className={`font-semibold transition-colors duration-300 tracking-wide ${
                      isCompleted
                        ? 'text-green-600'
                        : isActive
                        ? 'text-gray-900'
                        : 'text-gray-500'
                    }`}>
                      {step.label}
                    </div>
                    <div className={`text-sm transition-colors duration-300 tracking-wide ${
                      isCompleted
                        ? 'text-green-500'
                        : isActive
                        ? 'text-gray-600'
                        : 'text-gray-400'
                    }`}>
                      {isCompleted ? 'Completed' : isActive ? 'In Progress' : 'Upcoming'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress Bar for Mobile */}
          <div className="mt-8">
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="text-center mt-4">
              <span className="text-gray-600 text-base tracking-wide">
                Step {currentStepIndex + 1} of {steps.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
