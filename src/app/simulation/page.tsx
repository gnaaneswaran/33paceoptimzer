"use client";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import SelectionScreen from "@/components/simulation/selection-screen";
import DashboardLayout from "@/components/simulation/dashboard-layout";
import { useSimulation } from '@/context/simulation-context';
import { AnimatePresence, motion } from 'framer-motion';
import IntroScreen from "@/components/simulation/intro-screen";

const SimulationContent = () => {
  const { simulationState } = useSimulation();

  return (
    <AnimatePresence mode="wait">
      {simulationState === 'selection' && (
        <motion.div
          key="selection"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col"
        >
          <SelectionScreen />
        </motion.div>
      )}
      {simulationState === 'intro' && (
        <motion.div
          key="intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col"
        >
            <IntroScreen />
        </motion.div>
      )}
       {simulationState === 'dashboard' && (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col h-full"
        >
          <DashboardLayout />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function SimulationPage() {
  return (
      <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
          <Header />
          <main className="flex-1 flex flex-col overflow-hidden pt-16" style={{ height: 'calc(100vh - 4rem)' }}>
              <SimulationContent />
          </main>
          {/* The footer is now positioned absolutely or handled differently to prevent it from taking up layout space that causes scrolling */}
      </div>
  );
}
