import { AlertTriangle, Satellite, Target, Activity, ArrowUp, FileText } from 'lucide-react';
import { SatelliteData } from '@/types/satellite';

interface AlertPanelProps {
  data: SatelliteData;
}

const AlertPanel = ({ data }: AlertPanelProps) => {
  const isHighRisk = data.maneuver.risk_level === 'HIGH';
  const isMediumRisk = data.maneuver.risk_level === 'MEDIUM';

  const getRiskColor = () => {
    switch (data.maneuver.risk_level) {
      case 'HIGH': return 'neon-red';
      case 'MEDIUM': return 'neon-yellow';
      default: return 'neon-green';
    }
  };

  return (
    <div className={`panel h-full flex flex-col ${isHighRisk ? 'panel-alert pulse-glow-red' : ''}`}>
      {/* Alert Header */}
      <div className={`panel-header flex items-center justify-between ${isHighRisk ? 'bg-destructive/20' : ''}`}>
        <div className="flex items-center gap-2">
          <AlertTriangle className={`w-4 h-4 ${isHighRisk ? 'neon-red blink-fast' : 'text-accent'}`} />
          <span className={isHighRisk ? 'neon-red' : 'neon-yellow'}>ALERT</span>
        </div>
        {isHighRisk && (
          <span className="text-xs neon-red blink uppercase tracking-wider">CRITICAL</span>
        )}
      </div>

      {/* Alert Content */}
      <div className="flex-1 p-4 space-y-4 overflow-auto">
        {/* Collision Risk Warning */}
        {isHighRisk && (
          <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-3 blink">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 neon-red" />
              <span className="font-orbitron font-bold neon-red text-sm">
                COLLISION RISK: HIGH
              </span>
            </div>
          </div>
        )}

        {/* Data Fields */}
        <div className="space-y-3">
          <DataRow 
            icon={<Satellite className="w-4 h-4" />}
            label="Satellite"
            value={data.satellite}
            valueClass="neon-cyan"
          />
          
          <DataRow 
            icon={<Target className="w-4 h-4" />}
            label="Risk Level"
            value={data.maneuver.risk_level}
            valueClass={getRiskColor()}
          />
          
          <DataRow 
            icon={<Activity className="w-4 h-4" />}
            label="Action"
            value={data.maneuver.action}
            valueClass={isHighRisk ? 'neon-red' : 'neon-yellow'}
          />
          
          <DataRow 
            icon={<ArrowUp className="w-4 h-4" />}
            label="Delta-V"
            value={`${data.maneuver.delta_v} m/s`}
            valueClass="neon-green"
          />
          
          <DataRow 
            icon={<ArrowUp className="w-4 h-4" />}
            label="Altitude Change"
            value={`${data.maneuver.altitude_change} km`}
            valueClass="neon-green"
          />
          
          <DataRow 
            icon={<ArrowUp className="w-4 h-4" />}
            label="Direction"
            value={data.maneuver.direction}
            valueClass="neon-cyan"
          />
        </div>

        {/* Status Note */}
        <div className="mt-4 pt-3 border-t border-border/30">
          <div className="flex items-start gap-2">
            <FileText className="w-4 h-4 text-muted-foreground mt-0.5" />
            <div>
              <span className="data-label">Status Note</span>
              <p className={`text-sm mt-1 ${isHighRisk ? 'neon-orange' : 'text-foreground'}`}>
                {data.maneuver.note}
              </p>
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        <div className={`mt-4 p-3 rounded-lg border ${
          isHighRisk 
            ? 'bg-destructive/10 border-destructive/50' 
            : isMediumRisk 
              ? 'bg-accent/10 border-accent/50'
              : 'bg-primary/10 border-primary/50'
        }`}>
          <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Status</div>
          <div className={`font-orbitron font-bold ${
            isHighRisk ? 'neon-red' : isMediumRisk ? 'neon-yellow' : 'neon-green'
          }`}>
            {isHighRisk ? 'EVASIVE MANEUVERING' : isMediumRisk ? 'MONITORING' : 'NOMINAL'}
          </div>
        </div>
      </div>
    </div>
  );
};

interface DataRowProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  valueClass?: string;
}

const DataRow = ({ icon, label, value, valueClass = '' }: DataRowProps) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2 text-muted-foreground">
      {icon}
      <span className="text-xs uppercase tracking-wider">{label}</span>
    </div>
    <span className={`font-orbitron font-bold text-sm ${valueClass}`}>{value}</span>
  </div>
);

export default AlertPanel;
