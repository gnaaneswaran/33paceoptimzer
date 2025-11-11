"use client";

import { useState } from 'react';
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import SelectionScreen from "@/components/simulation/selection-screen";
import DashboardLayout from "@/components/simulation/dashboard-layout";
import { SimulationProvider, useSimulation } from '@/context/simulation-context';
import { AnimatePresence, motion } from 'framer-motion';

const SimulationContent = () => {
  const { selectedSeries, setSelectedSeries } = useSimulation();

  return (
    <AnimatePresence mode="wait">
      {!selectedSeries ? (
        <motion.div
          key="selection"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col"
        >
          <SelectionScreen onSelectSeries={setSelectedSeries} />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col"
        >
          <DashboardLayout />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function SimulationPage() {
  return (
    <SimulationProvider>
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <Header />
            <main className="flex-1 flex flex-col pt-16">
                <SimulationContent />
            </main>
            <Footer />
        </div>
    </SimulationProvider>
  );
}
