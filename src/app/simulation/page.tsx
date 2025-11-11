"use client";

import { useState } from 'react';
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import SelectionScreen from "@/components/simulation/selection-screen";
import DashboardLayout from "@/components/simulation/dashboard-layout";
import { SimulationProvider, useSimulation } from '@/context/simulation-context';

type Series = 'F1' | 'FE' | 'MotoGP' | null;

const SimulationContent = () => {
  const { selectedSeries, setSelectedSeries } = useSimulation();

  if (!selectedSeries) {
    return <SelectionScreen onSelectSeries={setSelectedSeries} />;
  }

  return <DashboardLayout />;
};

export default function SimulationPage() {
  return (
    <SimulationProvider>
      <div className="flex flex-col min-h-screen bg-background text-foreground">
        <Header />
        <main className="flex-1">
          <SimulationContent />
        </main>
        <Footer />
      </div>
    </SimulationProvider>
  );
}
