import { useState, useEffect, useCallback } from 'react';

export function useTimer(initialSeconds: number) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const [originalSeconds, setOriginalSeconds] = useState(initialSeconds);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds - 1);
      }, 1000);
    } else if (seconds <= 0) {
      setIsActive(false);
      if (interval) clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds]);

  const toggle = useCallback(() => setIsActive(!isActive), [isActive]);
  const reset = useCallback(() => {
    setSeconds(originalSeconds);
    setIsActive(false);
  }, [originalSeconds]);
  
  const setDuration = useCallback((newSeconds: number) => {
    setOriginalSeconds(newSeconds);
    setSeconds(newSeconds);
    setIsActive(false);
  }, []);

  const progress = originalSeconds > 0 ? ((originalSeconds - seconds) / originalSeconds) * 100 : 0;

  return {
    seconds,
    isActive,
    toggle,
    reset,
    setDuration,
    progress,
    originalSeconds
  };
}
