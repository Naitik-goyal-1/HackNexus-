import React, { useEffect, useRef } from 'react';
import { useInView, animate } from 'motion/react';
import { useSound } from '../hooks/useSound';

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUp({ to, from = 0, duration = 2, prefix = '', suffix = '', className }: CountUpProps) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });
  const { playSound } = useSound();
  const lastValue = useRef(from);

  useEffect(() => {
    if (inView && nodeRef.current) {
      const node = nodeRef.current;
      const controls = animate(from, to, {
        duration: duration,
        onUpdate(value) {
          const rounded = Math.floor(value);
          node.textContent = `${prefix}${rounded.toLocaleString()}${suffix}`;
          
          // Play tick sound every few increments to avoid audio overlap issues
          if (rounded !== lastValue.current && rounded % 2 === 0) {
            playSound('tick', 0.1);
            lastValue.current = rounded;
          }
        },
        ease: "easeOut"
      });

      return () => controls.stop();
    }
  }, [inView, from, to, prefix, suffix, duration, playSound]);

  return (
    <span ref={nodeRef} className={className}>
      {prefix}{from.toLocaleString()}{suffix}
    </span>
  );
}
