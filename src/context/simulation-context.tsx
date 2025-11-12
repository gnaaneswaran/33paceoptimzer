"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { circuits, Circuit } from '@/data/circuits';
import { initialLeaderboardDrivers, LeaderboardDriver } from '@/data/leaderboard';
import { initialFELeaderboardDrivers, FELaderboardDriver } from '@/data/fe-leaderboard';

type Series = 'F1' | 'FE' | 'MotoGP';
type SimulationState = 'selection' | 'intro' | 'dashboard';
type AnyDriver = LeaderboardDriver | FELaderboardDriver;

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
  resetSimulation: () => void;
  setSimulationSpeed: (speed: number) => void;
  currentLap: number;
  setCurrentLap: React.Dispatch<React.SetStateAction<number>>;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export const SimulationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedSeries, _setSelectedSeries] = useState<Series | null>(null);
  const [currentView, setCurrentView] = useState('simulate');
  const [simulationState, setSimulationState] = useState<SimulationState>('selection');
  const [selectedCircuit, _setSelectedCircuit] = useState<Circuit>(circuits[0]);

  const [drivers, setDrivers] = useState<AnyDriver[]>(initialLeaderboardDrivers);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [currentLap, setCurrentLap] = useState(1);

  const runSimulation = () => {
    if (!isRunning) {
      setIsRunning(true);
    }
    setIsPaused(false);
  };

  const pauseSimulation = () => {
    setIsPaused(true);
  };

  const resetSimulation = (series: Series | null = selectedSeries) => {
    setIsRunning(false);
    setIsPaused(true);
    setCurrentLap(1);
    if (series === 'FE') {
      setDrivers(initialFELeaderboardDrivers);
    } else {
      setDrivers(initialLeaderboardDrivers);
    }
  };


  useEffect(() => {
    const storedCircuitId = localStorage.getItem('selectedCircuit');
    if (storedCircuitId) {
      const storedCircuit = circuits.find(c => c.id === storedCircuitId);
      if (storedCircuit) {
        _setSelectedCircuit(storedCircuit);
      }
    }
    resetSimulation();
  }, []);

  const setSelectedCircuit = (circuit: Circuit) => {
    _setSelectedCircuit(circuit);
    localStorage.setItem('selectedCircuit', circuit.id);
    resetSimulation();
  };

  const setSelectedSeries = (series: Series | null) => {
    _setSelectedSeries(series);
    if (series) {
      resetSimulation(series);
      setSimulationState('intro');
    } else {
      setSimulationState('selection');
    }
  };

  useEffect(() => {
    if (!selectedSeries) {
      setSimulationState('selection');
    }
  }, [selectedSeries]);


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
      setCurrentLap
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
