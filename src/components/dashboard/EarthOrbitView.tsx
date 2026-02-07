import { useEffect, useState } from 'react';
import { DebrisObject } from '@/types/satellite';

interface EarthOrbitViewProps {
  satellitePosition: { x: number; y: number; z: number };
  debris: DebrisObject[];
  riskLevel: string;
}

const EarthOrbitView = ({ satellitePosition, debris, riskLevel }: EarthOrbitViewProps) => {
  const [orbitAngle, setOrbitAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOrbitAngle(prev => (prev + 0.5) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="panel h-full flex flex-col overflow-hidden">
      <div className="panel-header flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
          <span className="neon-cyan">ORBITAL VIEW</span>
        </div>
        <span className="text-xs text-muted-foreground">3D PROJECTION</span>
      </div>
      
      <div className="flex-1 relative grid-overlay scanlines flex items-center justify-center p-4">
        {/* Stars background */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-[2px] h-[2px] bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.3 + Math.random() * 0.7,
                animation: `pulse-glow ${2 + Math.random() * 3}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>

        {/* Earth and orbits container */}
        <div className="relative w-full max-w-[350px] aspect-square">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {/* Orbit paths */}
            <ellipse
              cx="100"
              cy="100"
              rx="85"
              ry="40"
              fill="none"
              stroke="hsl(160 100% 50% / 0.3)"
              strokeWidth="0.5"
              strokeDasharray="4 2"
              className="orbit-path"
              transform="rotate(-20 100 100)"
            />
            <ellipse
              cx="100"
              cy="100"
              rx="75"
              ry="35"
              fill="none"
              stroke="hsl(195 100% 50% / 0.3)"
              strokeWidth="0.5"
              strokeDasharray="4 2"
              transform="rotate(10 100 100)"
            />
            <ellipse
              cx="100"
              cy="100"
              rx="65"
              ry="30"
              fill="none"
              stroke="hsl(45 100% 60% / 0.3)"
              strokeWidth="0.5"
              strokeDasharray="4 2"
              transform="rotate(-5 100 100)"
            />

            {/* Earth glow */}
            <defs>
              <radialGradient id="earthGlow" cx="50%" cy="50%" r="50%">
                <stop offset="60%" stopColor="transparent" />
                <stop offset="100%" stopColor="hsl(195 100% 50% / 0.2)" />
              </radialGradient>
              <radialGradient id="earthGradient" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="hsl(210 80% 50%)" />
                <stop offset="50%" stopColor="hsl(160 60% 35%)" />
                <stop offset="100%" stopColor="hsl(220 50% 20%)" />
              </radialGradient>
            </defs>
            
            {/* Earth glow ring */}
            <circle cx="100" cy="100" r="45" fill="url(#earthGlow)" />
            
            {/* Earth */}
            <circle 
              cx="100" 
              cy="100" 
              r="30" 
              fill="url(#earthGradient)"
              stroke="hsl(195 100% 50% / 0.5)"
              strokeWidth="0.5"
            />
            
            {/* Continent hints */}
            <ellipse cx="95" cy="92" rx="8" ry="6" fill="hsl(120 40% 40% / 0.6)" />
            <ellipse cx="108" cy="105" rx="5" ry="8" fill="hsl(120 40% 40% / 0.5)" />
            <ellipse cx="88" cy="108" rx="4" ry="3" fill="hsl(120 40% 40% / 0.4)" />

            {/* Orbiting satellite */}
            <g style={{ transform: `rotate(${orbitAngle}deg)`, transformOrigin: '100px 100px' }}>
              <g transform="translate(170, 85)">
                {/* Satellite body */}
                <rect x="-4" y="-2" width="8" height="4" fill="hsl(45 100% 60%)" />
                {/* Solar panels */}
                <rect x="-10" y="-1" width="5" height="2" fill="hsl(195 100% 50%)" />
                <rect x="5" y="-1" width="5" height="2" fill="hsl(195 100% 50%)" />
                {/* Glow */}
                <circle cx="0" cy="0" r="6" fill="hsl(45 100% 60% / 0.3)" />
              </g>
            </g>

            {/* Debris objects */}
            {debris.slice(0, 10).map((d, i) => {
              const angle = ((d.angle + i * 36) * Math.PI) / 180;
              const orbitRadius = 50 + (i % 3) * 15;
              const x = 100 + Math.cos(angle) * orbitRadius;
              const y = 100 + Math.sin(angle) * (orbitRadius * 0.4);
              return (
                <g key={d.id}>
                  <circle
                    cx={x}
                    cy={y}
                    r={d.isDangerous ? 2 : 1.5}
                    fill={d.isDangerous ? "hsl(345 100% 60%)" : "hsl(0 0% 60%)"}
                    className={d.isDangerous ? "blink-fast" : ""}
                  />
                  {d.isDangerous && (
                    <circle
                      cx={x}
                      cy={y}
                      r="4"
                      fill="none"
                      stroke="hsl(345 100% 60% / 0.5)"
                      strokeWidth="0.5"
                      className="blink"
                    />
                  )}
                </g>
              );
            })}

            {/* Risk indicator ring */}
            {riskLevel === 'HIGH' && (
              <circle
                cx="100"
                cy="100"
                r="95"
                fill="none"
                stroke="hsl(345 100% 60% / 0.3)"
                strokeWidth="2"
                strokeDasharray="10 5"
                className="blink"
              />
            )}
          </svg>

          {/* Corner indicators */}
          <div className="absolute top-2 left-2 text-xs text-muted-foreground font-orbitron">
            <div>ALT: 420 km</div>
            <div>INC: 51.6°</div>
          </div>
          <div className="absolute top-2 right-2 text-xs text-right font-orbitron">
            <div className="neon-cyan">TRACKING</div>
            <div className="text-muted-foreground">15 OBJECTS</div>
          </div>
        </div>

        {/* Bottom info bar */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-muted-foreground">ORBIT STABLE</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">VEL: <span className="neon-green">7.66 km/s</span></span>
            <span className="text-muted-foreground">PER: <span className="neon-cyan">92.8 min</span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarthOrbitView;
