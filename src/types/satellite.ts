export interface Maneuver {
  risk_level: 'HIGH' | 'MEDIUM' | 'LOW';
  action: string;
  delta_v: number;
  altitude_change: number;
  direction: string;
  note: string;
}

export interface SatelliteData {
  satellite: string;
  x: number;
  y: number;
  z: number;
  maneuver: Maneuver;
}

export interface DebrisObject {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  speed: number;
  isDangerous: boolean;
}
