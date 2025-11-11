"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

type Series = 'F1' | 'FE' | 'MotoGP';

interface SimulationContextType {
  selectedSeries: Series | null;
  setSelectedSeries: (series: Series | null) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export const SimulationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedSeries, setSelectedSeries] = useState<Series | null>(null);
  const [currentView, setCurrentView] = useState('simulate');

  return (
    <SimulationContext.Provider value={{ selectedSeries, setSelectedSeries, currentView, setCurrentView }}>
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
