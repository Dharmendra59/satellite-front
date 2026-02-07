import { useState, useEffect, useCallback } from 'react';
import { SatelliteData, DebrisObject } from '@/types/satellite';

// Mock data for when API is not available
const generateMockData = (): SatelliteData => {
  const riskLevels: ('HIGH' | 'MEDIUM' | 'LOW')[] = ['HIGH', 'MEDIUM', 'LOW'];
  const actions = ['AVOIDANCE', 'MONITORING', 'STANDBY'];
  const directions = ['UP', 'DOWN', 'LEFT', 'RIGHT'];
  
  return {
    satellite: "ISS (ZARYA)",
    x: (Math.random() - 0.5) * 1000,
    y: (Math.random() - 0.5) * 10000,
    z: (Math.random() - 0.5) * 8000,
    maneuver: {
      risk_level: riskLevels[Math.floor(Math.random() * 3)],
      action: actions[Math.floor(Math.random() * 3)],
      delta_v: Math.round(Math.random() * 20) / 100,
      altitude_change: Math.round(Math.random() * 50) / 10,
      direction: directions[Math.floor(Math.random() * 4)],
      note: "Emergency maneuver executed"
    }
  };
};

// Generate random debris objects
const generateDebris = (count: number): DebrisObject[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100 - 50,
    y: Math.random() * 100 - 50,
    angle: Math.random() * 360,
    distance: 20 + Math.random() * 70,
    speed: 0.5 + Math.random() * 2,
    isDangerous: Math.random() > 0.7,
  }));
};

export const useSatelliteData = () => {
  const [data, setData] = useState<SatelliteData | null>(null);
  const [debris, setDebris] = useState<DebrisObject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // 🔥 REAL API FETCH WITH FALLBACK
  const fetchData = useCallback(async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/position');

      if (!response.ok) throw new Error('API not available');

      const result: SatelliteData = await response.json();
      setData(result);
      setError(null);

    } catch (err) {
      // Fallback to mock data if API fails
      setData(generateMockData());
      setError('Using simulated data - API unavailable');
    } finally {
      setIsLoading(false);
      setLastUpdate(new Date());
    }
  }, []);

  // Update debris positions smoothly
  const updateDebris = useCallback(() => {
    setDebris(prev => 
      prev.map(d => ({
        ...d,
        angle: (d.angle + d.speed) % 360,
      }))
    );
  }, []);

  useEffect(() => {
    // Initial debris generation
    setDebris(generateDebris(15));
    
    // Initial API fetch
    fetchData();

    // Fetch new satellite data every 5 sec
    const dataInterval = setInterval(fetchData, 5000);
    
    // Animate debris every 100ms
    const debrisInterval = setInterval(updateDebris, 100);

    return () => {
      clearInterval(dataInterval);
      clearInterval(debrisInterval);
    };
  }, [fetchData, updateDebris]);

  return { data, debris, isLoading, error, lastUpdate };
};





//hardcoded data 
// import { useState, useEffect, useCallback } from 'react';
// import { SatelliteData, DebrisObject } from '@/types/satellite';

// // Mock data for when API is not available
// const generateMockData = (): SatelliteData => {
//   const riskLevels: ('HIGH' | 'MEDIUM' | 'LOW')[] = ['HIGH', 'MEDIUM', 'LOW'];
//   const actions = ['AVOIDANCE', 'MONITORING', 'STANDBY'];
//   const directions = ['UP', 'DOWN', 'LEFT', 'RIGHT'];
  
//   return {
//     satellite: "ISS (ZARYA)",
//     x: (Math.random() - 0.5) * 1000,
//     y: (Math.random() - 0.5) * 10000,
//     z: (Math.random() - 0.5) * 8000,
//     maneuver: {
//       risk_level: riskLevels[Math.floor(Math.random() * 3)],
//       action: actions[Math.floor(Math.random() * 3)],
//       delta_v: Math.round(Math.random() * 20) / 100,
//       altitude_change: Math.round(Math.random() * 50) / 10,
//       direction: directions[Math.floor(Math.random() * 4)],
//       note: "Emergency maneuver executed"
//     }
//   };
// };

// // Generate random debris objects
// const generateDebris = (count: number): DebrisObject[] => {
//   return Array.from({ length: count }, (_, i) => ({
//     id: i,
//     x: Math.random() * 100 - 50,
//     y: Math.random() * 100 - 50,
//     angle: Math.random() * 360,
//     distance: 20 + Math.random() * 70,
//     speed: 0.5 + Math.random() * 2,
//     isDangerous: Math.random() > 0.7,
//   }));
// };

// export const useSatelliteData = () => {
//   const [data, setData] = useState<SatelliteData | null>(null);
//   const [debris, setDebris] = useState<DebrisObject[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

//   const fetchData = useCallback(() => {
//     // Use simulated data for demo purposes
//     setData(generateMockData());
//     setError(null);
//     setIsLoading(false);
//     setLastUpdate(new Date());
//   }, []);

//   // Update debris positions
//   const updateDebris = useCallback(() => {
//     setDebris(prev => 
//       prev.map(d => ({
//         ...d,
//         angle: (d.angle + d.speed) % 360,
//       }))
//     );
//   }, []);

//   useEffect(() => {
//     // Initial debris generation
//     setDebris(generateDebris(15));
    
//     // Fetch data immediately
//     fetchData();

//     // Fetch every 5 seconds
//     const dataInterval = setInterval(fetchData, 5000);
    
//     // Update debris every 100ms for smooth animation
//     const debrisInterval = setInterval(updateDebris, 100);

//     return () => {
//       clearInterval(dataInterval);
//       clearInterval(debrisInterval);
//     };
//   }, [fetchData, updateDebris]);

//   return { data, debris, isLoading, error, lastUpdate };
// };
