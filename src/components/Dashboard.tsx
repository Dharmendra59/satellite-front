import { useSatelliteData } from '@/hooks/useSatelliteData';
import Header from './dashboard/Header';
import RadarDisplay from './dashboard/RadarDisplay';
import EarthOrbitView from './dashboard/EarthOrbitView';
import AlertPanel from './dashboard/AlertPanel';
import StatusStrip from './dashboard/StatusStrip';
import ManeuverTimeline from './dashboard/ManeuverTimeline';
import OrbitInfoPanel from './dashboard/OrbitInfoPanel';
import { Loader2 } from 'lucide-react';

const Dashboard = () => {
  const { data, debris, isLoading, error, lastUpdate } = useSatelliteData();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
          <p className="font-orbitron text-primary animate-pulse">INITIALIZING SYSTEMS...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="font-orbitron text-destructive">SYSTEM ERROR: NO DATA</p>
      </div>
    );
  }

  const satellitePosition = { x: data.x, y: data.y, z: data.z };

  return (
    <div className="min-h-screen bg-background grid-overlay scanlines flex flex-col">
      {/* Header */}
      <Header lastUpdate={lastUpdate} />

      {/* Error Banner */}
      {error && (
        <div className="px-4 py-2 bg-accent/10 border-b border-accent/30">
          <p className="text-xs text-accent text-center font-mono">{error}</p>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 space-y-4 overflow-auto">
        {/* Top Row - Main Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Radar Display */}
          <div className="lg:col-span-3">
            <RadarDisplay 
              satellitePosition={satellitePosition}
              debris={debris}
            />
          </div>

          {/* Earth Orbit View */}
          <div className="lg:col-span-6">
            <EarthOrbitView 
              satellitePosition={satellitePosition}
              debris={debris}
              riskLevel={data.maneuver.risk_level}
            />
          </div>

          {/* Alert Panel */}
          <div className="lg:col-span-3">
            <AlertPanel data={data} />
          </div>
        </div>

        {/* Status Strip */}
        <StatusStrip data={data} />

        {/* Bottom Row - Timeline and Orbit Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-9">
            <ManeuverTimeline data={data} />
          </div>
          <div className="lg:col-span-3">
            <OrbitInfoPanel data={data} />
          </div>
        </div>
      </main>

      {/* Footer Status Bar */}
      <footer className="px-4 py-2 border-t border-border/30 flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-muted-foreground">SYSTEM NOMINAL</span>
          </div>
          <span className="text-muted-foreground">|</span>
          <span className="text-muted-foreground">
            TRACKING: <span className="neon-cyan">{debris.length} OBJECTS</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-muted-foreground">
            POSITION: X:<span className="neon-green">{data.x.toFixed(2)}</span> Y:<span className="neon-green">{data.y.toFixed(2)}</span> Z:<span className="neon-green">{data.z.toFixed(2)}</span>
          </span>
          <span className="font-orbitron text-primary">SATCOM v2.4.1</span>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
