"use client";

import { useEffect, useRef, useState } from "react";
import { colors, typography, transitions } from "@/lib/design-tokens";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number; // milliseconds
  useSpringPhysics?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * AnimatedCounter Component
 * Animates a number from 0 to target value with optional spring physics
 * Used in metrics, statistics, and dashboard displays
 */
export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  duration = 2000,
  useSpringPhysics = true,
  className = "",
  style = {},
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const currentValueRef = useRef(0);

  useEffect(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    startTimeRef.current = null;
    currentValueRef.current = 0;
    velocityRef.current = 0;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      let newValue: number;

      if (useSpringPhysics && progress < 1) {
        // Spring physics animation (easeOutElastic-like)
        const elasticity = 0.6;
        const oscillation = Math.pow(2, -10 * progress) * Math.sin((progress * 40 - 3) * (Math.PI / 6));
        newValue = value * (1 - elasticity * oscillation) * progress;
      } else {
        // Linear interpolation
        newValue = value * progress;
      }

      currentValueRef.current = newValue;
      setDisplayValue(newValue);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
        startTimeRef.current = null;
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [value, duration, useSpringPhysics]);

  // Format the display value
  const formatted = displayValue.toFixed(decimals).replace(/\.0+$/, "");

  return (
    <span
      className={className}
      style={{
        ...style,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * StatisticCard Component
 * Displays a statistic with animated counter
 * Ready-to-use card layout
 */
interface StatisticCardProps {
  value: number;
  label: string;
  suffix?: string;
  icon?: React.ReactNode;
  accent?: string;
}

export function StatisticCard({
  value,
  label,
  suffix = "",
  icon,
  accent = colors.accent[600],
}: StatisticCardProps) {
  const [hasEntered, setHasEntered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      style={{
        padding: "24px",
        backgroundColor: colors.primary[800],
        border: `1px solid ${accent}40`,
        borderRadius: "12px",
        textAlign: "center",
        transition: `all ${transitions.durations.normal} ${transitions.timingFunctions.springMedium}`,
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = colors.primary[700];
        (e.currentTarget as HTMLElement).style.borderColor = accent;
        (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 24px ${accent}20`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = colors.primary[800];
        (e.currentTarget as HTMLElement).style.borderColor = `${accent}40`;
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      {/* Icon */}
      {icon && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "12px",
            color: accent,
            fontSize: "24px",
          }}
        >
          {icon}
        </div>
      )}

      {/* Counter Value */}
      <div
        style={{
          fontSize: "32px",
          fontWeight: "bold",
          color: accent,
          marginBottom: "8px",
          fontVariantNumeric: "tabular-nums",
          minHeight: "40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {hasEntered ? (
          <AnimatedCounter
            value={value}
            suffix={suffix}
            duration={2000}
            useSpringPhysics={true}
          />
        ) : (
          "0" + suffix
        )}
      </div>

      {/* Label */}
      <div
        style={{
          fontSize: "14px",
          color: "rgba(255, 255, 255, 0.7)",
          fontWeight: "500",
        }}
      >
        {label}
      </div>
    </div>
  );
}

/**
 * CounterGroup Component
 * Displays multiple statistics with animated counters
 */
interface CounterGroupProps {
  statistics: StatisticCardProps[];
  columns?: 1 | 2 | 3 | 4;
  title?: string;
}

export function CounterGroup({
  statistics,
  columns = 3,
  title,
}: CounterGroupProps) {
  return (
    <div>
      {title && (
        <h2
          style={{
            fontSize: typography.fontSize["2xl"],
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral.white,
            marginBottom: "32px",
            textAlign: "center",
          }}
        >
          {title}
        </h2>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: "24px",
        }}
      >
        {statistics.map((stat, index) => (
          <StatisticCard key={index} {...stat} />
        ))}
      </div>
    </div>
  );
}

export default AnimatedCounter;
