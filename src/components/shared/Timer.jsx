import { useState, useEffect, useCallback } from 'react';
import { TIMER_SECONDS } from '../../data/questions';

export default function Timer({ startTime, onTimeUp, isPaused = false, duration = TIMER_SECONDS }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [hasTimedOut, setHasTimedOut] = useState(false);

  const calculateTimeLeft = useCallback(() => {
    if (!startTime || isPaused) return timeLeft;
    const elapsed = (Date.now() - startTime) / 1000;
    return Math.max(0, duration - elapsed);
  }, [startTime, isPaused, timeLeft, duration]);

  useEffect(() => {
    if (!startTime) {
      setTimeLeft(duration);
      setHasTimedOut(false);
      return;
    }

    const interval = setInterval(() => {
      if (!isPaused) {
        const remaining = calculateTimeLeft();
        setTimeLeft(remaining);

        if (remaining <= 0 && !hasTimedOut) {
          setHasTimedOut(true);
          onTimeUp?.();
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, [startTime, isPaused, calculateTimeLeft, onTimeUp, hasTimedOut, duration]);

  // Get color based on time remaining (scaled to duration)
  const getTimerColor = () => {
    const ratio = timeLeft / duration;
    if (ratio > 0.66) return 'text-success';
    if (ratio > 0.33) return 'text-warning';
    return 'text-error';
  };

  // Format time as MM:SS
  const formatTimer = () => {
    const mins = Math.floor(timeLeft / 60);
    const secs = Math.floor(timeLeft % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Get glow class
  const getGlowClass = () => {
    const ratio = timeLeft / duration;
    if (ratio > 0.66) return 'shadow-glow-success';
    if (ratio > 0.33) return 'shadow-glow-gold';
    return 'shadow-glow-error';
  };

  return (
    <div className={`
      flex items-center justify-center
      bg-bg-secondary border-2 border-border-custom rounded-lg
      px-6 py-4 ${getGlowClass()}
      transition-all duration-300
      ${timeLeft <= 5 && timeLeft > 0 ? 'animate-pulse' : ''}
    `}>
      <div className="flex items-center gap-3">
        <span className="text-text-secondary text-sm font-display">TEMPO</span>
        <span className={`
          timer-display text-4xl font-bold ${getTimerColor()}
          transition-colors duration-300
        `}>
          {isPaused ? 'PAUSA' : formatTimer()}
        </span>
      </div>
    </div>
  );
}

// Compact version for player view
export function TimerCompact({ startTime, isPaused = false, duration = TIMER_SECONDS }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (!startTime) {
      setTimeLeft(duration);
      return;
    }

    const interval = setInterval(() => {
      if (!isPaused) {
        const elapsed = (Date.now() - startTime) / 1000;
        setTimeLeft(Math.max(0, duration - elapsed));
      }
    }, 100);

    return () => clearInterval(interval);
  }, [startTime, isPaused, duration]);

  const getTimerColor = () => {
    const ratio = timeLeft / duration;
    if (ratio > 0.66) return 'text-success';
    if (ratio > 0.33) return 'text-warning';
    return 'text-error';
  };

  const formatTimer = () => {
    const mins = Math.floor(timeLeft / 60);
    const secs = Math.floor(timeLeft % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`timer-display text-2xl font-bold ${getTimerColor()}`}>
      {isPaused ? 'PAUSA' : formatTimer()}
    </div>
  );
}
