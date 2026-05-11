import { useState, useEffect } from 'react';

const CountdownTimer = () => {
  const [time, setTime] = useState({ days: 0, hours: 23, minutes: 19, seconds: 56 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        return prev; // Упрощенно
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const blocks = [
    { label: 'Days', val: time.days },
    { label: 'Hours', val: time.hours },
    { label: 'Minutes', val: time.minutes },
    { label: 'Seconds', val: time.seconds },
  ];

  return (
    <div className="flex gap-4 items-end">
      {blocks.map((b, i) => (
        <div key={b.label} className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[12px] font-semibold">{b.label}</span>
            <span className="text-3xl font-bold tabular-nums">
              {String(b.val).padStart(2, '0')}
            </span>
          </div>
          {i !== blocks.length - 1 && (
            <span className="text-[#E07575] text-3xl font-bold mb-1">:</span>
          )}
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;