
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useSimulation } from "@/context/simulation-context";
import { AnimatePresence, motion } from "framer-motion";

const TelemetryDataPoint = ({ label, value, unit, valueColor }: { label: string, value: string | number, unit?: string, valueColor?: string }) => {
    const formattedValue = typeof value === 'number' ? Math.round(value) : value;

    return (
        <motion.div 
            className="bg-border/20 p-3 rounded-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <p className="text-muted-foreground text-xs">{label}</p>
            <motion.div 
                className={`text-2xl font-bold font-mono ${valueColor}`}
                key={formattedValue}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.1 }}
            >
                {formattedValue} {unit && <span className="text-base font-normal">{unit}</span>}
            </motion.div>
        </motion.div>
    );
};


export const TelemetryStreamWidget = () => {
    const { selectedDriver } = useSimulation();

    if (!selectedDriver) {
        return (
             <Card className="h-full flex flex-col">
                <CardHeader>
                    <CardTitle>Telemetry Stream</CardTitle>
                    <CardDescription>Select a driver to view live data.</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex items-center justify-center">
                    <p className="text-muted-foreground">No driver selected.</p>
                </CardContent>
            </Card>
        );
    }
    
    const driver = selectedDriver;
    const tyreTemp = driver.tyreTemps || { FL: 0, FR: 0, RL: 0, RR: 0 };


    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle>Telemetry Stream</CardTitle>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={driver.shortName}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <CardDescription>Live data from car #{driver.number} ({driver.shortName})</CardDescription>
                    </motion.div>
                </AnimatePresence>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden">
                <AnimatePresence>
                     <motion.div 
                        key={driver.shortName}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 text-sm"
                    >
                        <TelemetryDataPoint label="Speed" value={Math.round(driver.speed || 0)} unit="km/h" valueColor="text-primary" />
                        <TelemetryDataPoint label="RPM" value={Math.round(driver.rpm || 0).toLocaleString()} />
                        <TelemetryDataPoint label="Throttle" value={`${Math.round(driver.throttle || 0)}%`} valueColor="text-green-400" />
                        <TelemetryDataPoint label="Brake" value={`${Math.round(driver.brake || 0)}%`} valueColor="text-red-400" />
                        <TelemetryDataPoint label="DRS" value={driver.drsOpen ? 'OPEN' : 'CLOSED'} valueColor={driver.drsOpen ? "text-cyan-400" : ""} />
                        <TelemetryDataPoint label="Gear" value={driver.gear || 0} />
                        <TelemetryDataPoint label="ERS Mode" value="Hotlap" />
                        <TelemetryDataPoint label="ERS Charge" value="92%" />
                        <TelemetryDataPoint label="Tyre Temp FL" value={`${tyreTemp.FL.toFixed(0)}°C`} />
                        <TelemetryDataPoint label="Tyre Temp FR" value={`${tyreTemp.FR.toFixed(0)}°C`} />
                        <TelemetryDataPoint label="Tyre Temp RL" value={`${tyreTemp.RL.toFixed(0)}°C`} />
                        <TelemetryDataPoint label="Tyre Temp RR" value={`${tyreTemp.RR.toFixed(0)}°C`} />
                    </motion.div>
                </AnimatePresence>
            </CardContent>
        </Card>
    );
};
