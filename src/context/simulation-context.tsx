
"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { circuits, Circuit } from '@/data/circuits';
import { initialLeaderboardDrivers, LeaderboardDriver } from '@/data/leaderboard';
import { initialFELeaderboardDrivers, FELaderboardDriver } from '@/data/fe-leaderboard';

type Series = 'F1' | 'FE' | 'MotoGP';
type SimulationState = 'selection' | 'configuring' | 'driver-config' | 'dashboard';
export type PitStatus = 'none' | 'requested' | 'pitting' | 'exiting';

interface PitStop {
    lap: number;
    pitTime: number;
}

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
  resetSimulation: (series?: Series | null, config?: SimulationConfig) => void;
  setSimulationSpeed: (speed: number) => void;
  currentLap: number;
  setCurrentLap: React.Dispatch<React.SetStateAction<number>>;
  simulationConfig: SimulationConfig;
  setSimulationConfig: (config: SimulationConfig) => void;
  driverConfigs: Record<string, DriverConfig>;
  setDriverConfigs: React.Dispatch<React.SetStateAction<Record<string, DriverConfig>>>;
  requestPitStop: (driverShortName: string) => void;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

const tyreWearLimits = {
    'S': { base: 18, window: 4 }, // Pits around lap 18 +/- 2
    'M': { base: 28, window: 6 }, // Pits around lap 28 +/- 3
    'H': { base: 40, window: 8 }, // Pits around lap 40 +/- 4
};

const tyreCompoundMap = {
    "Soft": "S",
    "Medium": "M",
    "Hard": "H"
};


export const SimulationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedSeries, _setSelectedSeries] = useState<Series | null>(null);
  const [currentView, setCurrentView] = useState('simulate');
  const [simulationState, setSimulationState] = useState<SimulationState>('selection');
  const [selectedCircuit, _setSelectedCircuit] = useState<Circuit>(circuits[0]);

  const [drivers, setDrivers] = useState<AnyDriver[]>(initialLeaderboardDrivers);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [currentLap, setCurrentLap] = useState(0);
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
  
  const resetSimulation = useCallback((series: Series | null = selectedSeries, config: SimulationConfig = simulationConfig) => {
    setIsRunning(false);
    setIsPaused(true);
    setCurrentLap(0);
    
    let driverPool: AnyDriver[] = [];
    if (series === 'FE') {
      driverPool = JSON.parse(JSON.stringify(initialFELeaderboardDrivers));
    } else { // Default to F1
      driverPool = JSON.parse(JSON.stringify(initialLeaderboardDrivers));
    }

    const defaultDriverConfig: DriverConfig = {
        tyreCompound: "Medium",
        aggression: "Balanced",
        strategy: "Overcut",
        thermalEfficiency: "Optimal",
    };

    const initialConfigs: Record<string, DriverConfig> = {};
    const driversToShow = driverPool.slice(0, config.numCars).map((driver, index) => {
        initialConfigs[driver.shortName] = defaultDriverConfig;
        const tyreShort = driverConfigs[driver.shortName]?.tyreCompound.charAt(0) as 'S' | 'M' | 'H' || 'M';
        const tyreLimits = tyreWearLimits[tyreShort];
        const targetPitLap = tyreLimits.base + Math.floor(Math.random() * tyreLimits.window) - (tyreLimits.window / 2);
        
        return {
          ...driver,
          pos: index + 1,
          change: 'none',
          gap: '+0.000',
          lapProgress: 0, 
          pitStatus: 'none',
          pitStopTimer: 0,
          tyreAge: 0,
          speedBoost: 1,
          tyre: tyreShort,
          targetPitLap,
          pitStops: [],
          pitStopsMade: 0,
        };
    });

    setDriverConfigs(initialConfigs);
    setDrivers(driversToShow);
    
    const newCircuit = circuits.find(c => c.id === config.trackId) || circuits[0];
    _setSelectedCircuit(newCircuit);
    _setSimulationConfig(prev => ({ ...prev, totalLaps: newCircuit.totalLaps }));
  }, [selectedSeries, simulationConfig, driverConfigs]);

  const setSimulationConfig = (config: SimulationConfig) => {
    const newCircuit = circuits.find(c => c.id === config.trackId) || circuits[0];
    const newConfig = { ...config, totalLaps: newCircuit.totalLaps };
    _setSimulationConfig(newConfig);
    resetSimulation(selectedSeries, newConfig);
  };

  const requestPitStop = (driverShortName: string) => {
    setDrivers(prevDrivers =>
      prevDrivers.map(d =>
        d.shortName === driverShortName && d.pitStatus === 'none' ? { ...d, pitStatus: 'requested' } : d
      )
    );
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
    // Initialize with default config
    resetSimulation(selectedSeries, simulationConfig);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setSelectedCircuit = (circuit: Circuit) => {
    _setSelectedCircuit(circuit);
    localStorage.setItem('selectedCircuit', circuit.id);
    const newConfig = { ...simulationConfig, trackId: circuit.id, totalLaps: circuit.totalLaps };
    _setSimulationConfig(newConfig);
    resetSimulation(selectedSeries, newConfig);
  };

  const setSelectedSeries = (series: Series | null) => {
    _setSelectedSeries(series);
    if (series) {
      // Don't reset here, wait for config submission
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
      requestPitStop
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
