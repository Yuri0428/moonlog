import type { ReactNode } from 'react';

export interface Phase {
  /** First and last day of the phase, counting from day 1 of the period */
  from: number;
  to: number;
  color: string;
}

interface Props {
  phases: Phase[];
  cycleLength: number;
  day: number;
  size: number;
  thickness: number;
  children?: ReactNode;
}

/** A ring with one coloured arc per phase and a marker on the current day. */
export default function CycleRing({ phases, cycleLength, day, size, thickness, children }: Props) {
  const center = size / 2;
  const radius = center - thickness / 2 - 6;

  const pointAt = (days: number) => {
    const angle = (days / cycleLength) * 2 * Math.PI - Math.PI / 2;
    return { x: center + radius * Math.cos(angle), y: center + radius * Math.sin(angle) };
  };

  // Round line ends stick out, so each arc is shortened to leave a gap between phases
  const inset = (thickness / 2 / (2 * Math.PI * radius)) * cycleLength + 0.12;
  const marker = pointAt(day - 0.5);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        {phases.map(({ from, to, color }) => {
          const start = pointAt(from - 1 + inset);
          const end = pointAt(to - inset);
          const large = to - from + 1 - 2 * inset > cycleLength / 2 ? 1 : 0;
          return (
            <path
              key={from}
              d={`M${start.x} ${start.y} A${radius} ${radius} 0 ${large} 1 ${end.x} ${end.y}`}
              fill="none"
              stroke={color}
              strokeWidth={thickness}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx={marker.x} cy={marker.y} r={thickness * 0.72} fill="white" />
        <circle cx={marker.x} cy={marker.y} r={thickness * 0.34} fill="var(--color-lilac)" />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">{children}</div>
    </div>
  );
}
