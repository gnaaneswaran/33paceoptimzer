
"use client";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import SelectionScreen from "@/components/simulation/selection-screen";
import DashboardLayout from "@/components/simulation/dashboard-layout";
import { useSimulation } from '@/context/simulation-context';
import { AnimatePresence, motion } from 'framer-motion';
import { SimulationConfigDialog } from "@/components/simulation/simulation-config-dialog";
import DriverConfigScreen from "@/components/simulation/driver-config-screen";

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
      {simulationState === 'configuring' && (
        <motion.div
          key="configuring"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col items-center justify-center p-4"
        >
            <SimulationConfigDialog />
        </motion.div>
      )}
      {simulationState === 'driver-config' && (
        <motion.div
            key="driver-config"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col items-center justify-center p-4"
        >
            <DriverConfigScreen />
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
      <div className="flex flex-col min-h-screen bg-background text-foreground">
          <Header />
          <main className="flex-1 flex flex-col pt-16">
              <SimulationContent />
          </main>
          <Footer />
      </div>
  );
}
