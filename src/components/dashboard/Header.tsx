import { Satellite } from 'lucide-react';

interface HeaderProps {
  lastUpdate: Date;
}

const Header = ({ lastUpdate }: HeaderProps) => {
  return (
    <header className="relative flex items-center justify-between px-6 py-3 border-b border-border/30">
      {/* Left decorative element */}
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 bg-primary rounded-sm animate-pulse" />
        <div className="w-2 h-2 bg-secondary rounded-sm" />
      </div>

      {/* Center title */}
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-1">
          <div className="w-8 h-[2px] bg-gradient-to-r from-transparent to-primary" />
          <div className="w-4 h-[2px] bg-primary" />
        </div>
        
        <div className="flex items-center gap-3">
          <Satellite className="w-6 h-6 text-primary animate-pulse" />
          <h1 className="font-orbitron text-xl md:text-2xl font-bold tracking-wider neon-cyan">
            Collision Avoidance Monitoring
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-1">
          <div className="w-4 h-[2px] bg-primary" />
          <div className="w-8 h-[2px] bg-gradient-to-l from-transparent to-primary" />
        </div>
      </div>

      {/* Right status */}
      <div className="flex items-center gap-4 text-xs">
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-muted-foreground">LAST UPDATE:</span>
          <span className="neon-green font-orbitron">
            {lastUpdate.toLocaleTimeString()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="text-primary text-xs uppercase tracking-wider">LIVE</span>
        </div>
      </div>

      {/* Decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </header>
  );
};

export default Header;
