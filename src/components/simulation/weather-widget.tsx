"use client";

import { useState, useEffect } from 'react';
import { useSimulation } from '@/context/simulation-context';
import { Sun, Cloud, CloudRain, Wind, Droplets, Clock4 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const weatherConditions = [
    {
        condition: "Sunny",
        icon: <Sun className="h-6 w-6 text-yellow-400" />,
        temp: 28,
        humidity: 55,
        wind: 8,
    },
    {
        condition: "Overcast",
        icon: <Cloud className="h-6 w-6 text-gray-400" />,
        temp: 26,
        humidity: 68,
        wind: 12,
    },
    {
        condition: "Light Rain",
        icon: <CloudRain className="h-6 w-6 text-blue-400" />,
        temp: 22,
        humidity: 85,
        wind: 15,
    },
];

const WeatherInfo = ({ icon, value, label }: { icon: React.ReactNode, value: React.ReactNode, label: string }) => (
    <div className="flex items-center gap-2" title={label}>
        <div className="text-muted-foreground">{icon}</div>
        <span className="text-sm font-mono">{value}</span>
    </div>
);


export default function WeatherWidget() {
  const { selectedCircuit } = useSimulation();
  const [weatherIndex, setWeatherIndex] = useState(0);
  const [localTime, setLocalTime] = useState('');
  
  const currentCondition = weatherConditions[weatherIndex];

  useEffect(() => {
    // Cycle through weather conditions to simulate live data
    const weatherInterval = setInterval(() => {
      setWeatherIndex(prevIndex => (prevIndex + 1) % weatherConditions.length);
    }, 5000); // Change weather every 5 seconds

    return () => clearInterval(weatherInterval);
  }, []);
  
  useEffect(() => {
    // Simulate local track time
    const updateLocalTime = () => {
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
        setLocalTime(timeString);
    }

    updateLocalTime();
    const timeInterval = setInterval(updateLocalTime, 1000);

    return () => clearInterval(timeInterval);
  }, [selectedCircuit]);

  return (
    <AnimatePresence>
        <motion.div
            key={selectedCircuit.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute top-4 right-4 z-10 w-fit max-w-[380px] rounded-lg bg-background/50 backdrop-blur-sm p-3 border border-border/30 shadow-lg"
        >
            <div className="flex items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    {currentCondition.icon}
                    <div className="flex items-baseline gap-2">
                        <motion.div 
                            key={currentCondition.temp}
                            className="text-3xl font-bold"
                            initial={{ scale: 1 }}
                            animate={{ scale: [1, 1.1, 1], transition: { duration: 0.5 } }}
                        >
                            {currentCondition.temp}°
                        </motion.div>
                         <span className="text-lg text-muted-foreground capitalize">{currentCondition.condition}</span>
                    </div>
                </div>

                <div className="flex items-center gap-4 border-l border-border/30 pl-6">
                    <WeatherInfo icon={<Droplets size={16} />} value={`${currentCondition.humidity}%`} label="Humidity" />
                    <WeatherInfo icon={<Wind size={16} />} value={`${currentCondition.wind} km/h`} label="Wind" />
                </div>
                 
                 <div className="flex flex-col items-end text-right border-l border-border/30 pl-6">
                     <span className="font-semibold text-sm">{selectedCircuit.name}</span>
                     <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <Clock4 size={12} />
                        <span>{localTime}</span>
                     </div>
                 </div>
            </div>
        </motion.div>
    </AnimatePresence>
  );
}
