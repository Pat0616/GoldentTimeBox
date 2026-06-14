'use client';

import { useState, useEffect } from 'react';
import { FocusTimer } from './components/focus-timer';
import { ProgressTracker } from './components/progress-tracker';
import { AchievementBadge } from './components/achievement-badge';

export default function App() {
  const [totalSessions, setTotalSessions] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load sessions from localStorage
    const saved = localStorage.getItem('totalSessions');
    if (saved) {
      setTotalSessions(parseInt(saved, 10));
    }
    setIsLoading(false);
  }, []);

  const handleSessionComplete = () => {
    const newTotal = totalSessions + 1;
    setTotalSessions(newTotal);
    localStorage.setItem('totalSessions', newTotal.toString());
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading your ascension...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/8 px-4 py-8 md:py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="text-primary/40 text-5xl md:text-6xl mb-2">✦</div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-3">
            The Dilation Box
          </h1>
          <p className="text-primary/70 text-base md:text-lg font-medium">
            Enter the time dilation, complete 8 hours of focused cultivation
          </p>
        </div>

        {/* Current Achievement */}
        <div className="mb-8">
          <AchievementBadge sessionsCompleted={totalSessions} />
        </div>

        {/* Timer */}
        <div className="mb-8">
          <FocusTimer onSessionComplete={handleSessionComplete} />
        </div>

        {/* Progress */}
        <div>
          <ProgressTracker sessionsCompleted={totalSessions} />
        </div>
      </div>
    </main>
  );
}
