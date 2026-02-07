import { AlertTriangle, Rocket, Orbit } from 'lucide-react';
import { SatelliteData } from '@/types/satellite';

interface StatusStripProps {
  data: SatelliteData;
}

const StatusStrip = ({ data }: StatusStripProps) => {
  const getRiskStyles = () => {
    switch (data.maneuver.risk_level) {
      case 'HIGH':
        return {
          bg: 'bg-destructive/10',
          border: 'border-destructive/50',
          text: 'neon-red',
          indicator: 'bg-destructive',
        };
      case 'MEDIUM':
        return {
          bg: 'bg-accent/10',
          border: 'border-accent/50',
          text: 'neon-yellow',
          indicator: 'bg-accent',
        };
      default:
        return {
          bg: 'bg-primary/10',
          border: 'border-primary/50',
          text: 'neon-green',
          indicator: 'bg-primary',
        };
    }
  };

  const riskStyles = getRiskStyles();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Conjunction Warning */}
      <div className={`panel ${riskStyles.bg} ${data.maneuver.risk_level === 'HIGH' ? 'pulse-glow-red' : ''}`}>
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-1 h-8 ${riskStyles.indicator} ${data.maneuver.risk_level === 'HIGH' ? 'blink-fast' : ''}`} />
            <div>
              <div className="flex items-center gap-2">
                <AlertTriangle className={`w-4 h-4 ${riskStyles.text}`} />
                <span className={`font-orbitron font-bold text-sm ${riskStyles.text}`}>
                  Conjunction Warning
                </span>
              </div>
            </div>
          </div>
          
          <div className="space-y-2 pl-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Closest Approach</span>
              <span className="font-orbitron neon-cyan text-sm">02:15 min</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Collision Prob.</span>
              <span className={`font-orbitron text-sm ${riskStyles.text}`}>28%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Risk Level</span>
              <span className={`font-orbitron font-bold ${riskStyles.text} ${data.maneuver.risk_level === 'HIGH' ? 'blink' : ''}`}>
                {data.maneuver.risk_level}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Evasive Action */}
      <div className="panel bg-accent/5">
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-8 bg-accent" />
            <div>
              <div className="flex items-center gap-2">
                <Rocket className="w-4 h-4 neon-yellow" />
                <span className="font-orbitron font-bold text-sm neon-yellow">
                  Evasive Action Initiated
                </span>
              </div>
            </div>
          </div>
          
          <div className="space-y-2 pl-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Action</span>
              <span className="font-orbitron neon-orange text-sm">{data.maneuver.action}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Delta-V</span>
              <span className="font-orbitron neon-green text-sm">{data.maneuver.delta_v} m/s</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Maneuver Start</span>
              <span className="font-orbitron neon-cyan text-sm">01:45 min</span>
            </div>
          </div>
        </div>
      </div>

      {/* New Orbit Info */}
      <div className="panel bg-primary/5">
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-8 bg-primary" />
            <div>
              <div className="flex items-center gap-2">
                <Orbit className="w-4 h-4 neon-green" />
                <span className="font-orbitron font-bold text-sm neon-green">
                  New Path Calculated
                </span>
              </div>
            </div>
          </div>
          
          <div className="space-y-2 pl-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Alt. Change</span>
              <span className="font-orbitron neon-cyan text-sm">{data.maneuver.altitude_change} km</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Direction</span>
              <span className="font-orbitron neon-green text-sm">{data.maneuver.direction}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Status</span>
              <span className="font-orbitron neon-green text-sm">COLLISION AVOIDED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusStrip;
