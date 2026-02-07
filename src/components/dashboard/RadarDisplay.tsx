import { useEffect, useState } from 'react';
import { DebrisObject } from '@/types/satellite';

interface RadarDisplayProps {
  satellitePosition: { x: number; y: number; z: number };
  debris: DebrisObject[];
}

const RadarDisplay = ({ satellitePosition, debris }: RadarDisplayProps) => {
  const [sweepAngle, setSweepAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSweepAngle(prev => (prev + 2) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Normalize satellite position for display
  const satX = 50 + (satellitePosition.x / 1000) * 10;
  const satY = 50 + (satellitePosition.y / 10000) * 10;

  return (
    <div className="panel h-full flex flex-col">
      <div className="panel-header flex items-center gap-2">
        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        <span className="neon-green">RADAR VIEW</span>
      </div>
      
      <div className="flex-1 p-4 flex items-center justify-center">
        <div className="relative w-full aspect-square max-w-[280px]">
          {/* Radar background */}
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Grid circles */}
            {[20, 35, 50, 65, 80].map((r, i) => (
              <circle
                key={i}
                cx="50"
                cy="50"
                r={r / 2}
                fill="none"
                stroke="hsl(160 100% 50% / 0.2)"
                strokeWidth="0.3"
                className="orbit-path"
              />
            ))}
            
            {/* Cross lines */}
            <line x1="50" y1="5" x2="50" y2="95" stroke="hsl(160 100% 50% / 0.15)" strokeWidth="0.3" />
            <line x1="5" y1="50" x2="95" y2="50" stroke="hsl(160 100% 50% / 0.15)" strokeWidth="0.3" />
            <line x1="15" y1="15" x2="85" y2="85" stroke="hsl(160 100% 50% / 0.1)" strokeWidth="0.3" />
            <line x1="85" y1="15" x2="15" y2="85" stroke="hsl(160 100% 50% / 0.1)" strokeWidth="0.3" />

            {/* Radar sweep */}
            <defs>
              <linearGradient id="sweepGradient" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="hsl(160 100% 50% / 0)" />
                <stop offset="100%" stopColor="hsl(160 100% 50% / 0.4)" />
              </linearGradient>
            </defs>
            <g style={{ transform: `rotate(${sweepAngle}deg)`, transformOrigin: '50px 50px' }}>
              <path
                d="M 50 50 L 50 10 A 40 40 0 0 1 85 35 Z"
                fill="url(#sweepGradient)"
              />
              <line
                x1="50"
                y1="50"
                x2="50"
                y2="10"
                stroke="hsl(160 100% 50% / 0.8)"
                strokeWidth="0.5"
              />
            </g>

            {/* Debris objects */}
            {debris.map((d) => {
              const angle = (d.angle * Math.PI) / 180;
              const x = 50 + Math.cos(angle) * (d.distance / 2.5);
              const y = 50 + Math.sin(angle) * (d.distance / 2.5);
              return (
                <circle
                  key={d.id}
                  cx={x}
                  cy={y}
                  r={d.isDangerous ? 1.5 : 1}
                  fill={d.isDangerous ? "hsl(345 100% 60%)" : "hsl(45 100% 60%)"}
                  className={d.isDangerous ? "blink-fast" : ""}
                  style={{
                    filter: d.isDangerous 
                      ? 'drop-shadow(0 0 3px hsl(345 100% 60%))' 
                      : 'drop-shadow(0 0 2px hsl(45 100% 60%))'
                  }}
                />
              );
            })}

            {/* Satellite (center) */}
            <rect
              x={satX - 2}
              y={satY - 2}
              width="4"
              height="4"
              fill="hsl(45 100% 60%)"
              stroke="hsl(45 100% 70%)"
              strokeWidth="0.5"
              style={{ filter: 'drop-shadow(0 0 5px hsl(45 100% 60%))' }}
            />

            {/* Outer ring glow */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="hsl(160 100% 50% / 0.3)"
              strokeWidth="1"
              style={{ filter: 'drop-shadow(0 0 5px hsl(160 100% 50% / 0.5))' }}
            />
          </svg>

          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/50" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/50" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-primary/50" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/50" />
        </div>
      </div>

      {/* Legend */}
      <div className="px-4 pb-4 flex items-center justify-center gap-6 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-accent" style={{ filter: 'drop-shadow(0 0 3px hsl(45 100% 60%))' }} />
          <span className="text-muted-foreground">Satellite</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-destructive" style={{ filter: 'drop-shadow(0 0 3px hsl(345 100% 60%))' }} />
          <span className="text-muted-foreground">Debris</span>
        </div>
      </div>
    </div>
  );
};

export default RadarDisplay;
