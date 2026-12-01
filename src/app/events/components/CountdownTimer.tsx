"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate?: string; // ISO string or date parseable string
  countdownLabel?: string;
  elapsedLabel?: string;
}

export default function CountdownTimer({
  targetDate = "2026-12-04T09:00:00+05:30",
  countdownLabel = "Event Countdown to Day 1",
  elapsedLabel = "Event Started • Time Elapsed",
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [hasStarted, setHasStarted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const calculateTime = () => {
      const difference = +new Date(targetDate) - +new Date();
      const started = difference <= 0;
      // Count down before targetDate, then count up once targetDate is reached
      const absoluteDiff = Math.abs(difference);

      setHasStarted(started);
      setTimeLeft({
        days: Math.floor(absoluteDiff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((absoluteDiff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((absoluteDiff / 1000 / 60) % 60),
        seconds: Math.floor((absoluteDiff / 1000) % 60),
      });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const timeBlocks = [
    { label: "DAYS", value: mounted ? timeLeft.days : 0 },
    { label: "HOURS", value: mounted ? timeLeft.hours : 0 },
    { label: "MINS", value: mounted ? timeLeft.minutes : 0 },
    { label: "SECS", value: mounted ? timeLeft.seconds : 0 },
  ];

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-teal-300 font-semibold mb-3">
        {mounted && hasStarted && (
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
        )}
        <span>{mounted && hasStarted ? elapsedLabel : countdownLabel}</span>
      </div>

      <div className="flex items-center justify-center gap-2 sm:gap-4">
        {timeBlocks.map((block, index) => (
          <motion.div
            key={block.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className={`flex-1 min-w-[70px] sm:min-w-[90px] bg-gradient-to-b from-indigo-950/80 to-blue-950/80 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-4 text-center border shadow-lg shadow-indigo-950/40 relative overflow-hidden group ${
              mounted && hasStarted
                ? "border-emerald-400/40"
                : "border-indigo-500/30"
            }`}
          >
            {/* Ambient highlight */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-indigo-500/10 to-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            
            <div className="text-2xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-indigo-100 to-teal-300 tracking-tight font-mono">
              {String(block.value).padStart(2, "0")}
            </div>
            <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-indigo-300/90 mt-1">
              {block.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
