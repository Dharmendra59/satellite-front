import { SatelliteData } from '@/types/satellite';

interface OrbitInfoPanelProps {
  data: SatelliteData;
}

const OrbitInfoPanel = ({ data }: OrbitInfoPanelProps) => {
  return (
    <div className="panel">
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Estimated Impact</span>
          <span className="font-orbitron neon-red text-lg">00:00:32</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Path Adjustment</span>
          <span className="font-orbitron neon-cyan">ΔV {data.maneuver.delta_v} m/s</span>
        </div>
        
        <div className="h-[1px] bg-border/30 my-2" />
        
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">New Orbit</span>
          <div className="text-right">
            <div className="font-orbitron neon-green text-sm">Altitude: <span className="neon-cyan">720</span> km</div>
            <div className="font-orbitron neon-green text-sm">Inclination: <span className="neon-cyan">98.5°</span></div>
          </div>
        </div>
      </div>
      
      {/* Mini orbit visualization */}
      <div className="p-4 border-t border-border/30">
        <div className="relative h-20 flex items-center justify-center">
          <svg viewBox="0 0 100 60" className="w-full h-full max-w-[150px]">
            {/* Earth */}
            <circle cx="50" cy="30" r="12" fill="hsl(210 80% 40%)" />
            
            {/* Old orbit (red) */}
            <ellipse
              cx="50"
              cy="30"
              rx="40"
              ry="20"
              fill="none"
              stroke="hsl(345 100% 60% / 0.6)"
              strokeWidth="1"
              strokeDasharray="3 2"
            />
            
            {/* New orbit (green) */}
            <ellipse
              cx="50"
              cy="30"
              rx="42"
              ry="22"
              fill="none"
              stroke="hsl(160 100% 50% / 0.8)"
              strokeWidth="1.5"
              className="orbit-path"
            />
          </svg>
          
          {/* Legend */}
          <div className="absolute bottom-0 right-0 text-xs space-y-1">
            <div className="flex items-center gap-1">
              <div className="w-3 h-[2px] bg-destructive/60" />
              <span className="text-muted-foreground">OLD ORBIT</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-[2px] bg-primary" />
              <span className="neon-green">NEW ORBIT</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrbitInfoPanel;
