import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const InterviewAvatar = ({ 
  isAsking = false, 
  currentQuestion = '', 
  onQuestionComplete = () => {},
  avatarStyle = 'professional' // 'professional', 'friendly', 'casual'
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentExpression, setCurrentExpression] = useState('neutral');
  const speechRef = useRef(null);
  const [voiceSupported, setVoiceSupported] = useState(false);

  // Check if speech synthesis is supported
  useEffect(() => {
    setVoiceSupported('speechSynthesis' in window);
  }, []);

  // Handle question speaking
  useEffect(() => {
    if (isAsking && currentQuestion && voiceSupported) {
      speakQuestion(currentQuestion);
    }
  }, [isAsking, currentQuestion, voiceSupported]);

  const speakQuestion = (text) => {
    // Cancel any ongoing speech
    if (speechRef.current) {
      window.speechSynthesis.cancel();
    }

    setIsSpeaking(true);
    setCurrentExpression('speaking');

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configure voice settings
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1.1; // Slightly higher pitch for friendliness
    utterance.volume = 0.8;

    // Try to use a pleasant voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
      voice.name.includes('Google') || 
      voice.name.includes('Microsoft') ||
      voice.lang.startsWith('en')
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      setCurrentExpression('speaking');
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setCurrentExpression('listening');
      onQuestionComplete();
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setCurrentExpression('neutral');
      onQuestionComplete();
    };

    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (speechRef.current) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setCurrentExpression('neutral');
    }
  };

  // Avatar expressions and animations
  const getAvatarStyle = () => {
    const baseStyle = "relative w-32 h-32 mx-auto mb-4";
    
    switch (avatarStyle) {
      case 'professional':
        return `${baseStyle} filter drop-shadow-lg`;
      case 'friendly':
        return `${baseStyle} filter drop-shadow-md`;
      default:
        return baseStyle;
    }
  };

  const getExpression = () => {
    switch (currentExpression) {
      case 'speaking':
        return { eyes: '😊', mouth: '🗣️' };
      case 'listening':
        return { eyes: '👀', mouth: '😌' };
      case 'thinking':
        return { eyes: '🤔', mouth: '💭' };
      default:
        return { eyes: '😊', mouth: '😊' };
    }
  };

  const expression = getExpression();

  return (
    <div className="flex flex-col items-center">
      {/* Avatar Container */}
      <motion.div 
        className={getAvatarStyle()}
        animate={{
          scale: isSpeaking ? [1, 1.05, 1] : 1,
          rotate: isSpeaking ? [0, 1, -1, 0] : 0,
        }}
        transition={{
          duration: isSpeaking ? 0.5 : 0.3,
          repeat: isSpeaking ? Infinity : 0,
          ease: "easeInOut"
        }}
      >
        {/* Avatar Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full opacity-20 animate-pulse" />
        
        {/* Avatar Face */}
        <div className="relative w-full h-full bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full border-4 border-white shadow-xl overflow-hidden">
          {/* Hair */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-20 h-12 bg-gradient-to-b from-amber-800 to-amber-900 rounded-t-full" />
          
          {/* Face */}
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-16 h-20 bg-gradient-to-b from-orange-200 to-orange-300 rounded-full">
            {/* Eyes */}
            <motion.div 
              className="absolute top-4 left-2 w-3 h-3 bg-gray-800 rounded-full"
              animate={{
                scaleY: isSpeaking ? [1, 0.3, 1] : 1,
              }}
              transition={{
                duration: 0.3,
                repeat: isSpeaking ? Infinity : 0,
              }}
            />
            <motion.div 
              className="absolute top-4 right-2 w-3 h-3 bg-gray-800 rounded-full"
              animate={{
                scaleY: isSpeaking ? [1, 0.3, 1] : 1,
              }}
              transition={{
                duration: 0.3,
                repeat: isSpeaking ? Infinity : 0,
                delay: 0.1,
              }}
            />
            
            {/* Nose */}
            <div className="absolute top-7 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-orange-400 rounded-full" />
            
            {/* Mouth */}
            <motion.div 
              className="absolute bottom-3 left-1/2 transform -translate-x-1/2"
              animate={{
                scale: isSpeaking ? [1, 1.2, 1] : 1,
              }}
              transition={{
                duration: 0.2,
                repeat: isSpeaking ? Infinity : 0,
              }}
            >
              {isSpeaking ? (
                <div className="w-4 h-2 bg-red-400 rounded-full" />
              ) : (
                <div className="w-4 h-1 bg-gray-700 rounded-full" />
              )}
            </motion.div>
          </div>
          
          {/* Shirt/Collar */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-8 bg-gradient-to-b from-blue-600 to-blue-800 rounded-t-lg" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-6 bg-white rounded-t-lg" />
        </div>
        
        {/* Speaking Animation Overlay */}
        <AnimatePresence>
          {isSpeaking && (
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-teal-400"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.8, 0.3, 0.8],
              }}
              exit={{ scale: 1, opacity: 0 }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Avatar Status */}
      <motion.div 
        className="text-center"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className={`w-2 h-2 rounded-full ${
            isSpeaking ? 'bg-red-400 animate-pulse' : 
            isAsking ? 'bg-yellow-400 animate-pulse' : 
            'bg-green-400'
          }`} />
          <span className="text-sm font-medium text-gray-300">
            {isSpeaking ? 'Speaking...' : 
             isAsking ? 'Asking Question' : 
             'Ready'}
          </span>
        </div>
        
        {/* Voice Controls */}
        {voiceSupported && (
          <div className="flex gap-2 justify-center">
            {isSpeaking && (
              <button
                onClick={stopSpeaking}
                className="px-3 py-1 text-xs bg-red-500/20 text-red-300 rounded-full hover:bg-red-500/30 transition-colors"
              >
                🔇 Stop
              </button>
            )}
            {!voiceSupported && (
              <span className="text-xs text-gray-500">Voice not supported</span>
            )}
          </div>
        )}
      </motion.div>

      {/* Question Display */}
      {currentQuestion && (
        <motion.div
          className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10 max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-gray-300 text-sm leading-relaxed">
            "{currentQuestion}"
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default InterviewAvatar;
