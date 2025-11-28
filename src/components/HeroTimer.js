"use client";
import { useState, useEffect } from 'react';

export default function HeroTimer({ targetDate, labels }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Avoid hydration mismatch
    setIsClient(true);

    const calculateTimeLeft = () => {
      // If targetDate is invalid, default to a future date or 0
      const target = targetDate ? new Date(targetDate) : new Date();
      const difference = +target - +new Date();

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      } else {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }
    };

    // Initial set
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  // Prevent hydration errors by showing nothing until mounted
  if (!isClient) return null;

  return (
    <div className="flex justify-center gap-4 md:gap-8 mb-8">
      <TimeBox value={timeLeft.days} label={labels?.days || 'Days'} />
      <TimeBox value={timeLeft.hours} label={labels?.hours || 'Hrs'} />
      <TimeBox value={timeLeft.minutes} label={labels?.minutes || 'Min'} />
      <TimeBox value={timeLeft.seconds} label={labels?.seconds || 'Sec'} />
    </div>
  );
}

// Small helper sub-component for layout
function TimeBox({ value, label }) {
  return (
    <div className="text-center px-4 py-2">
      <div className="text-4xl md:text-6xl font-black text-white font-mono tracking-tighter drop-shadow-lg">
        {value < 10 ? `0${value}` : value}
      </div>
      <div className="text-xs md:text-sm uppercase tracking-[0.2em] text-rose-200 font-bold mt-1">
        {label}
      </div>
    </div>
  );
}
