"use client";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import SelectionScreen from "@/components/simulation/selection-screen";
import DashboardLayout from "@/components/simulation/dashboard-layout";
import { useSimulation } from '@/context/simulation-context';
import { AnimatePresence, motion } from 'framer-motion';
import IntroScreen from "@/components/simulation/intro-screen";
import FitToScreenLayout from "@/components/simulation/fit-to-screen-layout";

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
          className="flex-1 flex flex-col"
        >
          <FitToScreenLayout>
            <DashboardLayout />
          </FitToScreenLayout>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function SimulationPage() {
  return (
      <div className="flex flex-col min-h-screen bg-background text-foreground overflow-hidden">
          <Header />
          <main className="flex-1 flex flex-col pt-16">
              <SimulationContent />
          </main>
          <Footer />
      </div>
  );
}
