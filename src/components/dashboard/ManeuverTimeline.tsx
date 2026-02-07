import { SatelliteData } from '@/types/satellite';

interface ManeuverTimelineProps {
  data: SatelliteData;
}

const ManeuverTimeline = ({ data }: ManeuverTimelineProps) => {
  const isHighRisk = data.maneuver.risk_level === 'HIGH';
  
  // Timeline markers
  const markers = [
    { time: 'T-3:00', position: 0 },
    { time: 'T-2:00', position: 25 },
    { time: 'T-1:00', position: 50 },
    { time: 'T+0:00', position: 75 },
    { time: '', position: 100 },
  ];

  return (
    <div className="panel">
      <div className="panel-header flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="neon-yellow">Approach Timeline</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-2 bg-destructive/60" />
            <span className="text-muted-foreground">RISK</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-2 bg-primary/60" />
            <span className="text-muted-foreground">MANEUVER</span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        {/* Timeline container */}
        <div className="relative h-24">
          {/* Background gradient bar */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-12 rounded-lg overflow-hidden">
            {/* Risk zone (left) */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-[60%] bg-gradient-to-r from-destructive/40 via-destructive/30 to-accent/30"
              style={{ 
                clipPath: 'polygon(0 100%, 0 0, 100% 0, 90% 100%)',
              }}
            />
            {/* Maneuver zone (right) */}
            <div 
              className="absolute right-0 top-0 bottom-0 w-[50%] bg-gradient-to-r from-accent/30 via-primary/30 to-primary/40"
              style={{ 
                clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0 100%)',
              }}
            />
            
            {/* Wave pattern overlay */}
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(345 100% 60% / 0.6)" />
                  <stop offset="40%" stopColor="hsl(45 100% 60% / 0.6)" />
                  <stop offset="100%" stopColor="hsl(160 100% 50% / 0.6)" />
                </linearGradient>
              </defs>
              <path
                d="M0,30 Q50,10 100,25 T200,20 T300,30 T400,15 T500,25 L500,48 L0,48 Z"
                fill="url(#waveGradient)"
                className="opacity-50"
              />
              <path
                d="M0,35 Q75,20 150,30 T300,25 T450,35 L500,30 L500,48 L0,48 Z"
                fill="hsl(160 100% 50% / 0.3)"
              />
            </svg>
          </div>

          {/* Center line */}
          <div className="absolute inset-x-0 top-1/2 h-[2px] bg-gradient-to-r from-destructive via-accent to-primary" />

          {/* Timeline markers */}
          {markers.map((marker, i) => (
            <div
              key={i}
              className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center"
              style={{ left: `${marker.position}%`, transform: `translateX(-50%) translateY(-50%)` }}
            >
              <div className="w-3 h-3 rounded-full bg-background border-2 border-accent mb-8" />
              <span className="text-xs text-muted-foreground font-orbitron absolute top-14">
                {marker.time}
              </span>
            </div>
          ))}

          {/* Maneuver execution marker */}
          <div 
            className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center z-10"
            style={{ left: '65%', transform: 'translateX(-50%) translateY(-50%)' }}
          >
            <div className="relative">
              <div className="w-4 h-4 rounded-full bg-accent border-2 border-accent animate-pulse" 
                   style={{ boxShadow: '0 0 15px hsl(45 100% 60% / 0.8)' }} />
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="text-xs font-orbitron neon-yellow">MANEUVER</span>
              </div>
            </div>
          </div>

          {/* Current position indicator */}
          <div 
            className="absolute top-1/2 -translate-y-1/2"
            style={{ left: '55%', transform: 'translateX(-50%) translateY(-50%)' }}
          >
            <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-l-transparent border-r-transparent border-b-primary"
                 style={{ filter: 'drop-shadow(0 0 5px hsl(160 100% 50% / 0.8))' }} />
          </div>

          {/* Labels */}
          <div className="absolute left-4 top-0 text-xs font-orbitron neon-red">RISK</div>
          <div className="absolute right-4 top-0 text-xs font-orbitron neon-green">MANEUVER</div>
        </div>

        {/* Bottom info */}
        <div className="mt-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="text-xs">
              <span className="text-muted-foreground">Estimated Impact: </span>
              <span className="font-orbitron neon-red">00:00:32</span>
            </div>
            <div className="text-xs">
              <span className="text-muted-foreground">Path Adjustment: </span>
              <span className="font-orbitron neon-cyan">ΔV {data.maneuver.delta_v} m/s</span>
            </div>
          </div>
          
          <div className={`px-4 py-2 rounded ${
            isHighRisk 
              ? 'bg-destructive/20 border border-destructive/50' 
              : 'bg-primary/20 border border-primary/50'
          }`}>
            <span className={`font-orbitron font-bold text-sm ${isHighRisk ? 'neon-red' : 'neon-green'}`}>
              {isHighRisk ? 'EXECUTING' : 'AVOIDED'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManeuverTimeline;
