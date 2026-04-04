'use client';
import { useEffect, useState } from 'react';

export function useCountUp(target, duration = 1200, decimals = 2) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let startTime = null;
    const start = 0;
    const end = target;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(parseFloat((start + (end - start) * eased).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };

    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, decimals]);

  return value;
}
