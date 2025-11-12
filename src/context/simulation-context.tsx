"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { circuits, Circuit } from '@/data/circuits';
import { initialLeaderboardDrivers, LeaderboardDriver } from '@/data/leaderboard';

type Series = 'F1' | 'FE' | 'MotoGP';
type SimulationState = 'selection' | 'intro' | 'dashboard';

interface SimulationContextType {
  selectedSeries: Series | null;
  setSelectedSeries: (series: Series | null) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  simulationState: SimulationState;
  setSimulationState: (state: SimulationState) => void;
  selectedCircuit: Circuit;
  setSelectedCircuit: (circuit: Circuit) => void;

  // Simulation controls
  drivers: LeaderboardDriver[];
  setDrivers: React.Dispatch<React.SetStateAction<LeaderboardDriver[]>>;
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

  // Simulation state
  const [drivers, setDrivers] = useState<LeaderboardDriver[]>(initialLeaderboardDrivers);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(true); // Paused by default
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [currentLap, setCurrentLap] = useState(1);

  const runSimulation = () => {
    // If it's already running, this just un-pauses it.
    // If it's not running, it starts the simulation.
    setIsRunning(true);
    setIsPaused(false);
  };

  const pauseSimulation = () => {
    setIsPaused(true);
  };

  const resetSimulation = () => {
    setIsRunning(false);
    setIsPaused(true);
    setDrivers(initialLeaderboardDrivers);
    setCurrentLap(1);
  };


  useEffect(() => {
    const storedCircuitId = localStorage.getItem('selectedCircuit');
    if (storedCircuitId) {
      const storedCircuit = circuits.find(c => c.id === storedCircuitId);
      if (storedCircuit) {
        _setSelectedCircuit(storedCircuit);
      }
    }
     // Ensure simulation is paused on initial load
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
      setSimulationState('intro');
      resetSimulation();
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
