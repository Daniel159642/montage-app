'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhotoUpload } from '@/components/PhotoUpload';
import { MusicSelector } from '@/components/MusicSelector';
import { ProgressCircle } from '@/components/ProgressCircle';
import { MontagePreview } from '@/components/MontagePreview';
import { NavigationFlow } from '@/components/NavigationFlow';
import { useMontageFlow } from '@/hooks/useMontageFlow';
import { Sparkles, Star, Heart, Zap, Upload, Camera, Music, Play } from 'lucide-react';
import Prism from '@/components/Prism';
import DomeGallery from '@/components/DomeGallery';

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

  useEffect(() => {
    if (currentStep === 'creating') {
      startCreation();
    }
  }, [currentStep, startCreation]);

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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="relative py-20 px-4 overflow-hidden">
        {/* Animated Prism Background */}
        <div className="absolute inset-0">
          <Prism
            animationType="rotate"
            timeScale={0.3}
            height={3.5}
            baseWidth={5.5}
            scale={2.8}
            hueShift={0.2}
            colorFrequency={1.2}
            noise={0.3}
            glow={1.2}
            transparent={true}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-12"
          >
            {/* Logo and Title */}
            <div className="flex items-center justify-center space-x-4 mb-12">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <h1 className="hero-title gradient-text">
                MontageApp
              </h1>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-subtitle text-gray-600 max-w-4xl mx-auto"
            >
              Turn your phone photos into something worth watching
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-12"
            >
              <button className="btn-primary text-lg">
                <Upload className="w-6 h-6 inline mr-3" />
                Upload Your Memories
              </button>
            </motion.div>
          </motion.div>

          {/* Editorial Feature Layout */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-32 space-y-32"
          >
            {/* Hero Feature - Large */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="relative"
            >
                              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center group">
                  <div className="lg:col-span-2 space-y-8 p-8 rounded-2xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-blue-100 group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-blue-50">
                    <div className="inline-block">
                      <span className="text-sm font-semibold tracking-widest text-blue-600 uppercase transition-all duration-300 group-hover:text-blue-700 group-hover:tracking-wider">Core Technology</span>
                    </div>
                    <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight transition-all duration-300 group-hover:text-gray-800 group-hover:scale-105 origin-left">
                      Photos that move
                      <span className="block text-4xl lg:text-5xl font-light text-gray-600 mt-2 transition-all duration-300 group-hover:text-gray-700 group-hover:font-normal">like they&apos;re alive</span>
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed max-w-2xl transition-all duration-300 group-hover:text-gray-700 group-hover:leading-relaxed">
                      We take your random photos and turn them into videos that actually look good. 
                      No editing skills needed—just upload and watch the magic happen.
                    </p>
                    <div className="flex items-center space-x-8 pt-4">
                      <div className="flex items-center space-x-2 group/item">
                        <div className="w-3 h-3 bg-blue-500 rounded-full transition-all duration-300 group-hover/item:scale-150 group-hover/item:bg-blue-600"></div>
                        <span className="text-sm text-gray-500 transition-all duration-300 group-hover/item:text-gray-700 group-hover/item:font-medium">Machine Learning</span>
                      </div>
                      <div className="flex items-center space-x-2 group/item">
                        <div className="w-3 h-3 bg-purple-500 rounded-full transition-all duration-300 group-hover/item:scale-150 group-hover/item:bg-purple-600"></div>
                        <span className="text-sm text-gray-500 transition-all duration-300 group-hover/item:text-gray-700 group-hover/item:font-medium">Computer Vision</span>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="w-full h-80 bg-gradient-to-br from-blue-50 to-purple-50 border-l-8 border-blue-500 p-8 flex items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-blue-200 group-hover:border-blue-600 group-hover:from-blue-100 group-hover:to-purple-100">
                      <div className="text-center space-y-4 transition-all duration-300 group-hover:scale-110">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 mx-auto rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-blue-300">
                          <Sparkles className="w-10 h-10 text-white transition-all duration-300 group-hover:scale-110" />
                        </div>
                        <div className="space-y-2">
                          <div className="h-2 bg-blue-200 rounded-full w-24 mx-auto transition-all duration-300 group-hover:bg-blue-300 group-hover:w-28"></div>
                          <div className="h-2 bg-purple-200 rounded-full w-20 mx-auto transition-all duration-300 group-hover:bg-purple-300 group-hover:w-24"></div>
                          <div className="h-2 bg-blue-200 rounded-full w-28 mx-auto transition-all duration-300 group-hover:bg-blue-300 group-hover:w-32"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
            </motion.div>

            {/* Two Even Feature Boxes */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
            >
              {/* Beautiful Feature Box */}
              <div className="group space-y-6 p-8 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-pink-100 hover:bg-gradient-to-br hover:from-white hover:to-pink-50">
                <div className="inline-block">
                  <span className="text-sm font-semibold tracking-widest text-pink-600 uppercase transition-all duration-300 group-hover:text-pink-700 group-hover:tracking-wider">Visual Excellence</span>
                </div>
                <h3 className="text-4xl font-bold text-gray-900 leading-tight transition-all duration-300 group-hover:text-gray-800 group-hover:scale-105 origin-left">
                  Beautiful
                  <span className="block text-2xl font-light text-gray-600 mt-1 transition-all duration-300 group-hover:text-gray-700 group-hover:font-normal">by Design</span>
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed transition-all duration-300 group-hover:text-gray-700 group-hover:leading-relaxed">
                  Every montage is crafted with attention to detail. Professional-grade visual effects, 
                  smooth transitions, and cinematic timing create content that stands out.
                </p>
                <div className="flex items-center space-x-6 pt-2">
                  <div className="flex items-center space-x-3 group/item">
                    <div className="w-2 h-2 bg-pink-400 rounded-full transition-all duration-300 group-hover/item:scale-150 group-hover/item:bg-pink-500"></div>
                    <span className="text-sm text-gray-500 transition-all duration-300 group-hover/item:text-gray-700 group-hover/item:font-medium">4K Quality</span>
                  </div>
                  <div className="flex items-center space-x-3 group/item">
                    <div className="w-2 h-2 bg-purple-400 rounded-full transition-all duration-300 group-hover/item:scale-150 group-hover/item:bg-purple-500"></div>
                    <span className="text-sm text-gray-500 transition-all duration-300 group-hover/item:text-gray-700 group-hover/item:font-medium">HDR Support</span>
                  </div>
                </div>
                <div className="w-full h-48 bg-gradient-to-br from-pink-50 to-purple-50 border-l-4 border-pink-500 p-6 flex items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-pink-200 group-hover:border-pink-600 group-hover:from-pink-100 group-hover:to-purple-100">
                  <div className="text-center space-y-3 transition-all duration-300 group-hover:scale-110">
                    <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 mx-auto rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-pink-300">
                      <Heart className="w-8 h-8 text-white transition-all duration-300 group-hover:scale-110" />
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 bg-pink-200 rounded-full w-20 mx-auto transition-all duration-300 group-hover:bg-pink-300 group-hover:w-24"></div>
                      <div className="h-1.5 bg-purple-200 rounded-full w-16 mx-auto transition-all duration-300 group-hover:bg-purple-300 group-hover:w-20"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lightning Fast Feature Box */}
              <div className="group space-y-6 p-8 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-100 hover:bg-gradient-to-br hover:from-white hover:to-emerald-50">
                <div className="inline-block">
                  <span className="text-sm font-semibold tracking-widest text-emerald-600 uppercase transition-all duration-300 group-hover:text-emerald-700 group-hover:tracking-wider">Performance</span>
                </div>
                <h3 className="text-4xl font-bold text-gray-900 leading-tight transition-all duration-300 group-hover:text-gray-800 group-hover:scale-105 origin-left">
                  Lightning Fast
                  <span className="block text-2xl font-light text-gray-600 mt-1 transition-all duration-300 group-hover:text-gray-700 group-hover:font-normal">Processing</span>
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed transition-all duration-300 group-hover:text-gray-700 group-hover:leading-relaxed">
                  Create professional montages in seconds, not hours. Our optimized pipeline delivers 
                  results faster than traditional editing software with real-time preview capabilities.
                </p>
                <div className="flex items-center space-x-6 pt-2">
                  <div className="flex items-center space-x-3 group/item">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full transition-all duration-300 group-hover/item:scale-150 group-hover/item:bg-emerald-500"></div>
                    <span className="text-sm text-gray-500 transition-all duration-300 group-hover/item:text-gray-700 group-hover/item:font-medium">Real-time Preview</span>
                  </div>
                  <div className="flex items-center space-x-3 group/item">
                    <div className="w-2 h-2 bg-blue-400 rounded-full transition-all duration-300 group-hover/item:scale-150 group-hover/item:bg-blue-500"></div>
                    <span className="text-sm text-gray-400 transition-all duration-300 group-hover/item:text-gray-700 group-hover/item:font-medium">Cloud Processing</span>
                  </div>
                </div>
                <div className="w-full h-48 bg-gradient-to-br from-emerald-50 to-blue-50 border-l-4 border-emerald-500 p-6 flex items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-emerald-200 group-hover:border-emerald-600 group-hover:from-emerald-100 group-hover:to-blue-100">
                  <div className="text-center space-y-3 transition-all duration-300 group-hover:scale-110">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 mx-auto rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-emerald-300">
                      <Zap className="w-8 h-8 text-white transition-all duration-300 group-hover:scale-110" />
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 bg-emerald-200 rounded-full w-20 mx-auto transition-all duration-300 group-hover:bg-emerald-300 group-hover:w-24"></div>
                      <div className="h-1.5 bg-blue-200 rounded-full w-16 mx-auto transition-all duration-300 group-hover:bg-blue-300 group-hover:w-20"></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Interactive Dome Gallery Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-slate-100 to-slate-200">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="section-title text-gray-900 mb-6">From Photos to Cinematic Masterpieces</h2>
            <p className="body-text text-gray-600 max-w-4xl mx-auto">
              Transform any collection of photos into stunning montages. From simple snapshots to professional-grade cinematic experiences, 
              our AI-powered technology turns your memories into something extraordinary. Also check out our dome gallery feature.
            </p>
          </motion.div>
          
          <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <DomeGallery 
              fit={0.6}
              minRadius={400}
              maxRadius={800}
              dragSensitivity={30}
              enlargeTransitionMs={400}
              imageBorderRadius="20px"
              openedImageBorderRadius="25px"
              grayscale={false}
              overlayBlurColor="#1e293b"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      {/* Main Content */}
      <main className="relative z-10 px-4 py-20">
        <div className="max-w-7xl mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/20 to-slate-100/30 pointer-events-none"></div>
          <div className="relative z-10">
            {/* Navigation Flow */}
            {currentStep !== 'upload' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-16"
              >
                <NavigationFlow currentStep={currentStep} />
              </motion.div>
            )}

            {/* Step Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {renderCurrentStep()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-20 px-4 mt-24">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-200/50 to-transparent pointer-events-none"></div>
        <div className="relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          {/* Divider */}
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mx-auto mb-12"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass-card p-12 max-w-3xl mx-auto"
          >
            <p className="body-text text-gray-600">
              Made with <span className="text-red-500">❤️</span> for creating beautiful memories
            </p>
            <div className="flex justify-center space-x-8 mt-6">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-red-500 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
            </div>
          </motion.div>
        </div>
        </div>
      </footer>
    </div>
  );
}
