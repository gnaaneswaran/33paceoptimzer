"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Series = 'F1' | 'FE' | 'MotoGP';
type SimulationState = 'selection' | 'intro' | 'dashboard';

interface SimulationContextType {
  selectedSeries: Series | null;
  setSelectedSeries: (series: Series | null) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  simulationState: SimulationState;
  setSimulationState: (state: SimulationState) => void;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export const SimulationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedSeries, _setSelectedSeries] = useState<Series | null>(null);
  const [currentView, setCurrentView] = useState('simulate');
  const [simulationState, setSimulationState] = useState<SimulationState>('selection');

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
    <SimulationContext.Provider value={{ selectedSeries, setSelectedSeries, currentView, setCurrentView, simulationState, setSimulationState }}>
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
