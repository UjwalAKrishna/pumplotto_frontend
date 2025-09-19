import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface CountdownTimerProps {
  endTime: Date | null;
}

const CountdownTimer = ({ endTime }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!endTime) {
      setTimeLeft(0);
      setIsRunning(false);
      return;
    }

    const updateTimer = () => {
      const now = new Date();
      const timeDiff = endTime.getTime() - now.getTime();
      
      if (timeDiff <= 0) {
        setTimeLeft(0);
        setIsRunning(false);
        return;
      }
      
      setTimeLeft(Math.floor(timeDiff / 1000));
      setIsRunning(true);
    };

    // Update immediately
    updateTimer();

    // Update every second
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    if (timeLeft <= 60) return 'text-destructive'; // Last minute - red
    if (timeLeft <= 300) return 'text-secondary'; // Last 5 minutes - orange/red
    return 'text-primary'; // Normal - yellow
  };

  const getProgressPercentage = () => {
    return ((20 * 60 - timeLeft) / (20 * 60)) * 100;
  };

  return (
    <div className="circus-card p-2 text-center lift-hover max-w-xs mx-auto">
      <h2 className="text-sm font-bold font-luckiest text-primary mb-1">NEXT DRAW</h2>
      <div className={`text-xl font-black font-luckiest ${getTimeColor()} mb-1 ${
        timeLeft <= 10 ? 'bounce-in' : ''
      }`}>
        {formatTime(timeLeft)}
      </div>
      <div className="text-xs text-muted-foreground font-inter">
        {!endTime 
          ? 'Waiting for game...' 
          : timeLeft === 0 
          ? 'Drawing in progress...' 
          : 'Collecting participants...'
        }
      </div>
    </div>
  );
};

export default CountdownTimer;