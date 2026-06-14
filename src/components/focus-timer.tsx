'use client';

import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Check } from 'lucide-react';
import { Button } from '../components/ui/button';

interface FocusTimerProps {
  onSessionComplete: () => void;
}

export function FocusTimer({ onSessionComplete }: FocusTimerProps) {
  const EIGHT_HOURS_SECONDS = 8 * 60 * 60;

  const [timeRemaining, setTimeRemaining] = useState(EIGHT_HOURS_SECONDS);
  const [isActive, setIsActive] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            onSessionComplete();
            setSessionStarted(false);
            return EIGHT_HOURS_SECONDS;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, timeRemaining, onSessionComplete]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartPause = () => {
    if (!sessionStarted) {
      setSessionStarted(true);
    }
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeRemaining(EIGHT_HOURS_SECONDS);
    setSessionStarted(false);
  };

  const progressPercent = ((EIGHT_HOURS_SECONDS - timeRemaining) / EIGHT_HOURS_SECONDS) * 100;

  return (
    <div className="bg-card rounded-2xl shadow-2xl border-2 border-primary p-8 md:p-12">
      <div className="flex flex-col items-center justify-center gap-8">
        {/* Progress Circle */}
        <div className="relative w-48 h-48 md:w-56 md:h-56">
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-primary/15 blur-2xl"></div>
          <svg className="w-full h-full transform -rotate-90 relative z-10" viewBox="0 0 200 200">
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-primary/20"
            />
            {/* Progress circle */}
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray={`${(progressPercent / 100) * (2 * Math.PI * 90)} ${2 * Math.PI * 90}`}
              className="text-primary transition-all duration-300"
              strokeLinecap="round"
            />
          </svg>
          {/* Time Display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-5xl md:text-6xl font-bold text-foreground font-mono drop-shadow-md">
              {formatTime(timeRemaining)}
            </div>
            <div className="text-xs md:text-sm text-foreground/70 mt-2 font-semibold">
              {progressPercent.toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="text-center">
          {sessionStarted && (
            <p className="text-foreground font-bold mb-2 text-sm md:text-base tracking-wide">
              {isActive ? '✦ CULTIVATING ✦' : '✦ PAUSED ✦'}
            </p>
          )}
          <p className="text-foreground/70 text-sm font-medium">
            {sessionStarted
              ? 'Stay focused. Complete the 8 hours to ascend.'
              : 'Ready to enter the dilation box?'}
          </p>
        </div>

        {/* Controls */}
        <div className="flex gap-4 flex-wrap justify-center w-full">
          <Button
            onClick={handleStartPause}
            className="bg-primary hover:bg-primary/90 text-white font-bold px-10 py-3 h-auto rounded-lg flex items-center gap-2 shadow-lg text-base md:text-lg"
            disabled={!sessionStarted && timeRemaining < EIGHT_HOURS_SECONDS && isActive}
          >
            {isActive ? (
              <>
                <Pause className="w-5 h-5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                {sessionStarted ? 'Resume' : 'Start'}
              </>
            )}
          </Button>

          <Button
            onClick={handleReset}
            variant="outline"
            className="border-2 border-primary text-primary hover:bg-primary/10 font-bold px-10 py-3 h-auto rounded-lg flex items-center gap-2 text-base md:text-lg"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </Button>
        </div>

        {/* Session Note */}
        {sessionStarted && !isActive && (
          <div className="bg-primary/15 border-2 border-primary/40 rounded-lg p-4 text-sm text-foreground font-medium text-center max-w-md">
            Your session is paused. Progress is safe. Resume when ready.
          </div>
        )}

        {!sessionStarted && timeRemaining < EIGHT_HOURS_SECONDS && (
          <div className="bg-primary/15 border-2 border-primary/40 rounded-lg p-4 text-sm text-foreground font-medium text-center max-w-md">
            Incomplete session detected. Reset to start fresh or continue.
          </div>
        )}
      </div>
    </div>
  );
}
