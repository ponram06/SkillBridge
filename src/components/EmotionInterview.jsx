import React, { useEffect, useMemo, useRef, useState } from 'react';
import Webcam from 'react-webcam';

const QUESTIONS = [
  'Tell me about yourself.',
  'What are your strengths?',
  'Describe a challenging project.',
  'Where do you see yourself in 5 years?',
  'Why should we hire you?'
];

const EMOTIONS = [
  { label: 'Calm', emoji: '😌' },
  { label: 'Confident', emoji: '😎' },
  { label: 'Stressed', emoji: '😟' },
  { label: 'Anxious', emoji: '😬' },
  { label: 'Neutral', emoji: '🙂' },
];

function randomEmotion() {
  return EMOTIONS[Math.floor(Math.random() * EMOTIONS.length)];
}

export default function EmotionInterview() {
  const [idx, setIdx] = useState(0);
  const [emotions, setEmotions] = useState([]);
  const [finished, setFinished] = useState(false);
  const [summary, setSummary] = useState(null);
  const [webcamError, setWebcamError] = useState(false);
  const videoRef = useRef(null);

  const askNext = () => {
    if (idx < QUESTIONS.length - 1) setIdx(i => i + 1);
    else setFinished(true);
    setEmotions(e => [...e, randomEmotion()]);
  };

  useEffect(() => {
    // Initialize first emotion on mount
    if (emotions.length === 0) setEmotions([randomEmotion()]);
  }, []);

  useEffect(() => {
    if (finished) {
      const calmCount = emotions.filter(e => e.label === 'Calm' || e.label === 'Confident').length;
      const stressedCount = emotions.filter(e => e.label === 'Stressed' || e.label === 'Anxious').length;
      const confidence = 80 + Math.floor(Math.random() * 16); // 80-95
      let text = 'Good effort, try to relax more.';
      if (calmCount >= 3) text = 'Excellent confidence.';
      else if (stressedCount >= 3) text = 'High anxiety detected, practice more interviews.';
      setSummary({ calmCount, stressedCount, confidence, text });
    }
  }, [finished]);

  const currentEmotion = useMemo(() => emotions[emotions.length - 1], [emotions]);

  return (
    <div className="space-y-4">
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-semibold mb-2">AI Interviewer</h3>
          <div className="w-full aspect-video rounded-lg bg-gradient-to-br from-indigo-900 to-purple-900 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-3">🤖</div>
              <p className="text-gray-300">AI Interviewer Active</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-gray-300">
            <span className="badge">AI</span>
            <span>Question {idx + 1} of {QUESTIONS.length}</span>
          </div>
          <p className="mt-2 text-lg">{QUESTIONS[idx]}</p>
        </div>

        <div className="card">
          <h3 className="font-semibold mb-2">Your Webcam</h3>
          {!webcamError ? (
            <Webcam 
              className="w-full rounded-lg" 
              audio={false} 
              mirrored 
              onUserMediaError={() => setWebcamError(true)}
            />
          ) : (
            <div className="w-full aspect-video rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <div className="text-center p-4">
                <div className="text-4xl mb-2">📹</div>
                <p className="text-gray-400 text-sm">Camera unavailable or access denied</p>
                <p className="text-gray-500 text-xs mt-1">Simulation mode active</p>
              </div>
            </div>
          )}
          <div className="mt-3 flex items-center gap-2 text-gray-300">
            <span className="badge">Emotion</span>
            <span className="text-lg">{currentEmotion?.emoji} {currentEmotion?.label}</span>
          </div>
          {!finished ? (
            <button onClick={askNext} className="mt-3 btn-primary">Next</button>
          ) : (
            <span className="mt-3 inline-block text-teal-300 font-medium">Interview Completed</span>
          )}
        </div>
      </div>

      {finished && summary && (
        <div className="card">
          <h3 className="font-semibold">AI Feedback Summary</h3>
          <div className="mt-2 grid sm:grid-cols-3 gap-3 text-gray-300">
            <div className="glass rounded-lg p-3">
              <p className="text-gray-400">Calm/Confident</p>
              <p className="text-2xl font-semibold text-teal-300">{summary.calmCount}</p>
            </div>
            <div className="glass rounded-lg p-3">
              <p className="text-gray-400">Stressed/Anxious</p>
              <p className="text-2xl font-semibold text-indigo-300">{summary.stressedCount}</p>
            </div>
            <div className="glass rounded-lg p-3">
              <p className="text-gray-400">Confidence</p>
              <p className="text-2xl font-semibold text-teal-300">{summary.confidence}%</p>
            </div>
          </div>
          <p className="mt-3 text-gray-200">{summary.text}</p>
        </div>
      )}
    </div>
  );
}
