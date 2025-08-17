import { useEffect, useRef, useState } from 'react';
import { KpiCard as KpiCardType } from '../types/kpi';
import { 
  clampConnections, 
  pulseDot, 
  tweenNumber, 
  animateCardHover, 
  animateCardLeave,
  animateStreamHover,
  animateStreamLeave,
  animateValueUpdate
} from '../utils/animations';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface KpiCardProps {
  data: KpiCardType;
  index: number;
}

export function KpiCard({ data, index }: KpiCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const upstreamRef = useRef<HTMLSpanElement>(null);
  const downstreamRef = useRef<HTMLSpanElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [prevValue, setPrevValue] = useState(data.value);

  // Get connection dot properties
  const { size, colorClass } = clampConnections(data.connections);

  // Mount animations
  useEffect(() => {
    // Animate numbers on mount
    if (valueRef.current) {
      tweenNumber(valueRef.current, 0, data.value, 800, prefersReducedMotion);
    }
    if (upstreamRef.current) {
      tweenNumber(upstreamRef.current, 0, data.upstream, 600, prefersReducedMotion);
    }
    if (downstreamRef.current) {
      tweenNumber(downstreamRef.current, 0, data.downstream, 600, prefersReducedMotion);
    }
  }, []);

  // Handle value updates
  useEffect(() => {
    if (prevValue !== data.value && valueRef.current) {
      animateValueUpdate(valueRef.current, prefersReducedMotion);
      tweenNumber(valueRef.current, prevValue, data.value, 400, prefersReducedMotion);
      setPrevValue(data.value);
    }
  }, [data.value]);

  // Handle hover animations
  const handleMouseEnter = () => {
    setIsHovered(true);
    if (cardRef.current) animateCardHover(cardRef.current, prefersReducedMotion);
    if (dotRef.current) pulseDot(dotRef.current, prefersReducedMotion);
    if (upstreamRef.current?.parentElement) {
      animateStreamHover(upstreamRef.current.parentElement, prefersReducedMotion);
    }
    if (downstreamRef.current?.parentElement) {
      animateStreamHover(downstreamRef.current.parentElement, prefersReducedMotion);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) animateCardLeave(cardRef.current, prefersReducedMotion);
    if (upstreamRef.current?.parentElement) {
      animateStreamLeave(upstreamRef.current.parentElement, prefersReducedMotion);
    }
    if (downstreamRef.current?.parentElement) {
      animateStreamLeave(downstreamRef.current.parentElement, prefersReducedMotion);
    }
  };

  // Get trend icon
  const getTrendIcon = () => {
    switch (data.trend) {
      case 'up':
        return <span className="text-green-500 dark:text-green-400 text-sm" aria-label="trend up">▲</span>;
      case 'down':
        return <span className="text-red-500 dark:text-red-400 text-sm" aria-label="trend down">▼</span>;
      case 'flat':
        return <span className="text-gray-400 dark:text-gray-500 text-sm" aria-label="trend flat">—</span>;
      default:
        return null;
    }
  };

  return (
    <div
      ref={cardRef}
      className={`kpi-card relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md dark:shadow-lg transition-shadow ${
        isHovered ? 'shadow-lg dark:shadow-xl' : ''
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      tabIndex={0}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      style={{ opacity: 0 }}
    >
      {/* Connection indicator dot */}
      <div 
        ref={dotRef}
        className={`absolute top-4 left-4 w-3 h-3 rounded-full ${colorClass}`}
        style={{ 
          transform: `scale(${size})`,
          boxShadow: `0 0 10px ${data.connections > 50 ? 'rgba(251, 146, 60, 0.5)' : 'rgba(96, 165, 250, 0.5)'}`
        }}
        aria-label={`${data.connections} connections`}
      />

      {/* Header */}
      <div className="mb-4 ml-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {data.title}
        </h3>
        {data.subtitle && (
          <p className="text-sm text-gray-500 dark:text-gray-400">{data.subtitle}</p>
        )}
      </div>

      {/* Main value */}
      <div className="mb-6 flex items-baseline gap-2">
        <span 
          ref={valueRef}
          className="text-4xl font-bold text-gray-900 dark:text-gray-100"
        >
          {data.value}
        </span>
        {data.unit && (
          <span className="text-xl text-gray-600 dark:text-gray-400">{data.unit}</span>
        )}
        {getTrendIcon()}
      </div>

      {/* Upstream/Downstream */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between text-gray-600 dark:text-gray-300">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
            </svg>
            Upstream:
          </span>
          <span ref={upstreamRef} className="font-medium">{data.upstream}</span>
        </div>
        <div className="flex items-center justify-between text-gray-600 dark:text-gray-300">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
            </svg>
            Downstream:
          </span>
          <span ref={downstreamRef} className="font-medium">{data.downstream}</span>
        </div>
      </div>
    </div>
  );
}