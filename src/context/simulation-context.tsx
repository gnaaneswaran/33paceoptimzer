"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { circuits, Circuit } from '@/data/circuits';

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
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export const SimulationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedSeries, _setSelectedSeries] = useState<Series | null>(null);
  const [currentView, setCurrentView] = useState('simulate');
  const [simulationState, setSimulationState] = useState<SimulationState>('selection');
  const [selectedCircuit, _setSelectedCircuit] = useState<Circuit>(circuits[0]);

  useEffect(() => {
    const storedCircuitId = localStorage.getItem('selectedCircuit');
    if (storedCircuitId) {
      const storedCircuit = circuits.find(c => c.id === storedCircuitId);
      if (storedCircuit) {
        _setSelectedCircuit(storedCircuit);
      }
    }
  }, []);

  const setSelectedCircuit = (circuit: Circuit) => {
    _setSelectedCircuit(circuit);
    localStorage.setItem('selectedCircuit', circuit.id);
  };

  const setSelectedSeries = (series: Series | null) => {
    _setSelectedSeries(series);
    if (series) {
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
      setSelectedCircuit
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
