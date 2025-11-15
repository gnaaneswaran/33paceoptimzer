
"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { circuits, Circuit } from '@/data/circuits';
import { initialLeaderboardDrivers, LeaderboardDriver } from '@/data/leaderboard';
import { initialFELeaderboardDrivers, FELaderboardDriver } from '@/data/fe-leaderboard';

type Series = 'F1' | 'FE' | 'MotoGP';
type SimulationState = 'selection' | 'configuring' | 'driver-config' | 'dashboard';
export type PitStatus = 'none' | 'requested' | 'pitting' | 'exiting';
export type FlagStatus = "None" | "Yellow Flag" | "Double Yellow" | "Safety Car" | "Red Flag";

interface PitStop {
    lap: number;
    pitTime: number;
}

type DriverStatus = "on_track" | "crashed" | "retired";

export type AnyDriver = (LeaderboardDriver | FELaderboardDriver) & { 
    lapProgress?: number;
    pitStatus?: PitStatus;
    pitStopTimer?: number;
    tyreAge?: number;
    speedBoost?: number;
    tyre?: 'S' | 'M' | 'H';
    targetPitLap?: number;
    pitStops?: PitStop[];
    pitStopsMade?: number;
    totalLaps?: number;
    status?: DriverStatus;
    // Telemetry
    speed?: number;
    rpm?: number;
    throttle?: number;
    brake?: number;
    gear?: number;
    drsOpen?: boolean;
    tyreTemps?: { FL: number, FR: number, RL: number, RR: number };
};
export type WeatherCondition = "Sunny" | "Overcast" | "Light Rain";

export interface SimulationConfig {
  numCars: number;
  trackId: string;
  totalLaps: number;
  safetyMode: "None" | "Yellow Flag" | "Double Yellow" | "Safety Car" | "Red Flag";
  weather: WeatherCondition;
  fuelStrategy: "Light" | "Balanced" | "Heavy";
  tyrePreset: "Soft" | "Medium" | "Hard";
  randomness: number;
}

export type DriverConfig = {
    tyreCompound: "Soft" | "Medium" | "Hard" | "Inter" | "Wet";
    aggression: "Calm" | "Balanced" | "Overdrive" | "AI-Adaptive";
    strategy: "Undercut" | "Overcut" | "SafetyCar" | "PaceSurge";
    thermalEfficiency: "Cold" | "Optimal" | "Hot-Blooded";
}

interface SafetyCar {
    lap: number;
    lapProgress: number;
}

interface SimulationContextType {
  selectedSeries: Series | null;
  setSelectedSeries: (series: Series | null) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  simulationState: SimulationState;
  setSimulationState: (state: SimulationState) => void;
  selectedCircuit: Circuit;
  setSelectedCircuit: (circuit: Circuit) => void;
  drivers: AnyDriver[];
  setDrivers: React.Dispatch<React.SetStateAction<AnyDriver[]>>;
  isRunning: boolean;
  isPaused: boolean;
  simulationSpeed: number;
  runSimulation: () => void;
  pauseSimulation: () => void;
  resetSimulation: (series?: Series | null, config?: SimulationConfig, currentDriverConfigs?: Record<string, DriverConfig>) => void;
  setSimulationSpeed: (speed: number) => void;
  currentLap: number;
  setCurrentLap: React.Dispatch<React.SetStateAction<number>>;
  simulationConfig: SimulationConfig;
  setSimulationConfig: (config: SimulationConfig) => void;
  driverConfigs: Record<string, DriverConfig>;
  setDriverConfigs: React.Dispatch<React.SetStateAction<Record<string, DriverConfig>>>;
  requestPitStop: (driverShortName: string) => void;
  flagStatus: FlagStatus;
  setFlagStatus: (status: FlagStatus) => void;
  safetyCar: SafetyCar | null;
  setSafetyCar: React.Dispatch<React.SetStateAction<SafetyCar | null>>;
  clearWreck: () => void;
  selectedDriver: AnyDriver | null;
  setSelectedDriver: (driver: AnyDriver | null) => void;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

const tyreWearLimits = {
    'S': { base: 18, window: 4 }, 
    'M': { base: 28, window: 6 },
    'H': { base: 40, window: 8 },
};

const tyreCompoundMap: { [key: string]: 'S' | 'M' | 'H' } = {
    "Soft": "S",
    "Medium": "M",
    "Hard": "H"
};


export const SimulationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedSeries, _setSelectedSeries] = useState<Series | null>(null);
  const [currentView, setCurrentView] = useState('simulate');
  const [simulationState, setSimulationState] = useState<SimulationState>('selection');
  const [selectedCircuit, _setSelectedCircuit] = useState<Circuit>(circuits[0]);

  const [drivers, setDrivers] = useState<AnyDriver[]>([]);
  const [selectedDriver, setSelectedDriver] = useState<AnyDriver | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [currentLap, setCurrentLap] = useState(0);
  const [flagStatus, _setFlagStatus] = useState<FlagStatus>('None');
  const [safetyCar, setSafetyCar] = useState<SafetyCar | null>(null);

  const [simulationConfig, _setSimulationConfig] = useState<SimulationConfig>({
    numCars: 10,
    trackId: circuits[0].id,
    totalLaps: circuits[0].totalLaps,
    safetyMode: 'None',
    weather: 'Sunny',
    fuelStrategy: 'Balanced',
    tyrePreset: 'Medium',
    randomness: 25,
  });

  const [driverConfigs, setDriverConfigs] = useState<Record<string, DriverConfig>>({});

  const runSimulation = () => {
    if (!isRunning) {
      setIsRunning(true);
    }
    setIsPaused(false);
  };

  const pauseSimulation = () => {
    setIsPaused(true);
  };
  
  const resetSimulation = useCallback((series: Series | null = selectedSeries, config: SimulationConfig = simulationConfig, currentDriverConfigs: Record<string, DriverConfig> = driverConfigs) => {
    setIsRunning(false);
    setIsPaused(true);
    setCurrentLap(0);
    _setFlagStatus('None');
    setSafetyCar(null);
    
    let driverPool: AnyDriver[] = [];
    if (series === 'FE') {
      driverPool = JSON.parse(JSON.stringify(initialFELeaderboardDrivers));
    } else { // Default to F1
      driverPool = JSON.parse(JSON.stringify(initialLeaderboardDrivers));
    }

    const initialConfigs: Record<string, DriverConfig> = {};
    const driversToShow = driverPool.slice(0, config.numCars).map((driver, index) => {
        const driverConfig = currentDriverConfigs[driver.shortName] || {
            tyreCompound: config.tyrePreset,
            aggression: "Balanced",
            strategy: "Overcut",
            thermalEfficiency: "Optimal",
        };

        if (!currentDriverConfigs[driver.shortName]) {
            initialConfigs[driver.shortName] = driverConfig;
        }

        const tyreShort = tyreCompoundMap[driverConfig.tyreCompound] || 'M';
        const tyreLimits = tyreWearLimits[tyreShort];
        const targetPitLap = tyreLimits.base + Math.floor(Math.random() * tyreLimits.window) - (tyreLimits.window / 2);
        
        return {
          ...driver,
          pos: index + 1,
          initialPos: index + 1,
          change: 'none',
          gap: '+0.000',
          lapProgress: 0.01 * (config.numCars - index),
          pitStatus: 'none',
          pitStopTimer: 0,
          tyreAge: 0,
          speedBoost: 1,
          tyre: tyreShort,
          targetPitLap,
          pitStops: [],
          pitStopsMade: 0,
          status: 'on_track',
          speed: 0,
          rpm: 0,
          throttle: 0,
          brake: 0,
          gear: 1,
          drsOpen: false,
          tyreTemps: { FL: 85, FR: 85, RL: 85, RR: 85 },
        };
    });

    if (Object.keys(initialConfigs).length > 0) {
        setDriverConfigs(prev => ({...prev, ...initialConfigs}));
    }
    setDrivers(driversToShow);
    setSelectedDriver(driversToShow[0] || null);
    
    const newCircuit = circuits.find(c => c.id === config.trackId) || circuits[0];
    _setSelectedCircuit(newCircuit);
    _setSimulationConfig(prev => ({ ...prev, totalLaps: newCircuit.totalLaps }));
  }, [selectedSeries, simulationConfig, driverConfigs]);

  const setSimulationConfig = (config: SimulationConfig) => {
    const newCircuit = circuits.find(c => c.id === config.trackId) || circuits[0];
    const newConfig = { ...config, totalLaps: newCircuit.totalLaps };
    _setSimulationConfig(newConfig);
    
    resetSimulation(selectedSeries, newConfig, driverConfigs);
  };
  
  useEffect(() => {
    if (simulationState === 'dashboard' && drivers.length === 0) {
        resetSimulation(selectedSeries, simulationConfig, driverConfigs);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [simulationState]);


  const requestPitStop = (driverShortName: string) => {
    setDrivers(prevDrivers =>
      prevDrivers.map(d =>
        d.shortName === driverShortName && d.pitStatus === 'none' ? { ...d, pitStatus: 'requested' } : d
      )
    );
  };

  const setFlagStatus = (status: FlagStatus) => {
    _setFlagStatus(status);
    if (status === 'Safety Car') {
        const leader = [...drivers].sort((a,b) => b.lapProgress! - a.lapProgress!)[0];
        setSafetyCar({ lap: leader.lap || 1, lapProgress: (leader.lapProgress || 0) + 0.1 });
    } else {
        setSafetyCar(null);
    }
    
    if (status !== 'None') {
        if (Math.random() < 0.4) { // 40% chance of incident
            const activeDrivers = drivers.filter(d => d.status === 'on_track');
            if (activeDrivers.length > 2) {
                const numToCrash = Math.random() < 0.7 ? 2 : 3;
                const shuffled = activeDrivers.sort(() => 0.5 - Math.random());
                const crashedDrivers = shuffled.slice(0, numToCrash).map(d => d.shortName);
                
                setDrivers(prev => prev.map(d => crashedDrivers.includes(d.shortName) ? { ...d, status: 'crashed' } : d));
            }
        }
    }
  };
  
  const clearWreck = () => {
    setDrivers(prev => prev.map(d => d.status === 'crashed' ? { ...d, status: 'retired' } : d).filter(d => d.status !== 'retired'));
    _setFlagStatus('None');
    setSafetyCar(null);
  };


  useEffect(() => {
    const storedCircuitId = localStorage.getItem('selectedCircuit');
    if (storedCircuitId) {
      const storedCircuit = circuits.find(c => c.id === storedCircuitId);
      if (storedCircuit) {
        _setSelectedCircuit(storedCircuit);
         _setSimulationConfig(prev => ({ ...prev, trackId: storedCircuit.id, numCars: prev.numCars || 10, totalLaps: storedCircuit.totalLaps }));
      }
    }
  }, []);

  const setSelectedCircuit = (circuit: Circuit) => {
    _setSelectedCircuit(circuit);
    localStorage.setItem('selectedCircuit', circuit.id);
    const newConfig = { ...simulationConfig, trackId: circuit.id, totalLaps: circuit.totalLaps };
    _setSimulationConfig(newConfig);
    resetSimulation(selectedSeries, newConfig, driverConfigs);
  };

  const setSelectedSeries = (series: Series | null) => {
    _setSelectedSeries(series);
    if (series) {
      setSimulationState('configuring');
    } else {
      setSimulationState('selection');
    }
  };

  useEffect(() => {
    if (simulationState === 'selection') {
      _setSelectedSeries(null);
    }
  }, [simulationState]);
  
  // Update selected driver if the list changes
    useEffect(() => {
        if (drivers.length > 0 && !drivers.find(d => d.shortName === selectedDriver?.shortName)) {
            setSelectedDriver(drivers[0]);
        }
        if(drivers.length > 0 && selectedDriver) {
            const updatedSelectedDriver = drivers.find(d => d.shortName === selectedDriver.shortName);
            if(updatedSelectedDriver) {
                setSelectedDriver(updatedSelectedDriver);
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [drivers]);


  return (
    <SimulationContext.Provider value={{ 
      selectedSeries, 
      setSelectedSeries, 
      currentView, 
      setCurrentView, 
      simulationState, 
      setSimulationState,
      selectedCircuit,
      setSelectedCircuit,
      drivers,
      setDrivers,
      isRunning,
      isPaused,
      simulationSpeed,
      runSimulation,
      pauseSimulation,
      resetSimulation,
      setSimulationSpeed,
      currentLap,
      setCurrentLap,
      simulationConfig,
      setSimulationConfig,
      driverConfigs,
      setDriverConfigs,
      requestPitStop,
      flagStatus,
      setFlagStatus,
      safetyCar,
      setSafetyCar,
      clearWreck,
      selectedDriver,
      setSelectedDriver
    }}>
      {children}
    </SimulationContext.Provider>
  );
};

export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
};
