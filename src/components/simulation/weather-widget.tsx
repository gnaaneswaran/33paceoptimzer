
"use client";

import { useState, useEffect } from 'react';
import { useSimulation } from '@/context/simulation-context';
import { Sun, Cloud, CloudRain, Wind, Droplets, Clock4 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const weatherConditions = [
    {
        condition: "Sunny",
        icon: <Sun className="h-5 w-5 text-yellow-400" />,
        temp: 28,
        humidity: 55,
        wind: 8,
    },
    {
        condition: "Overcast",
        icon: <Cloud className="h-5 w-5 text-gray-400" />,
        temp: 26,
        humidity: 68,
        wind: 12,
    },
    {
        condition: "Light Rain",
        icon: <CloudRain className="h-5 w-5 text-blue-400" />,
        temp: 22,
        humidity: 85,
        wind: 15,
    },
];

const WeatherInfo = ({ icon, value, label }: { icon: React.ReactNode, value: React.ReactNode, label: string }) => (
    <div className="flex items-center gap-1" title={label}>
        <div className="text-muted-foreground">{icon}</div>
        <span className="text-xs font-mono">{value}</span>
    </div>
);


export default function WeatherWidget() {
  const { selectedCircuit } = useSimulation();
  const [weatherIndex, setWeatherIndex] = useState(0);
  const [localTime, setLocalTime] = useState('');
  
  const currentCondition = weatherConditions[weatherIndex];

  useEffect(() => {
    const weatherInterval = setInterval(() => {
      setWeatherIndex(prevIndex => (prevIndex + 1) % weatherConditions.length);
    }, 5000); 

    return () => clearInterval(weatherInterval);
  }, []);
  
  useEffect(() => {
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
            className="w-fit rounded-lg bg-zinc-900/80 p-2 border border-border/30 shadow-lg"
        >
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    {currentCondition.icon}
                    <div className="flex items-baseline">
                        <motion.div 
                            key={currentCondition.temp}
                            className="text-xl font-bold"
                            initial={{ scale: 1 }}
                            animate={{ scale: [1, 1.1, 1], transition: { duration: 0.5 } }}
                        >
                            {currentCondition.temp}°
                        </motion.div>
                         <span className="text-sm text-muted-foreground capitalize ml-2">{currentCondition.condition}</span>
                    </div>
                </div>

                <div className="flex items-center gap-3 border-l border-border/30 pl-3">
                    <WeatherInfo icon={<Droplets size={14} />} value={`${currentCondition.humidity}%`} label="Humidity" />
                    <WeatherInfo icon={<Wind size={14} />} value={`${currentCondition.wind} km/h`} label="Wind" />
                </div>
                 
                 <div className="flex items-center gap-1.5 text-muted-foreground text-xs border-l border-border/30 pl-3">
                    <Clock4 size={12} />
                    <span>{localTime}</span>
                 </div>
            </div>
        </motion.div>
    </AnimatePresence>
  );
}
