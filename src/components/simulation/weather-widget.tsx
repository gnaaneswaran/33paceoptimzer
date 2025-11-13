
"use client";

import { useState, useEffect } from 'react';
import { useSimulation } from '@/context/simulation-context';
import { Sun, Cloud, CloudRain, Wind, Droplets, Clock4, Loader, AlertTriangle, CloudSun } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { getWeatherFlow, WeatherData } from '@/app/api/weather/flow';
import { Skeleton } from '../ui/skeleton';
import Image from 'next/image';

const WeatherInfo = ({ icon, value, label }: { icon: React.ReactNode, value: React.ReactNode, label: string }) => (
    <div className="flex items-center gap-1" title={label}>
        <div className="text-muted-foreground">{icon}</div>
        <span className="text-xs font-mono">{value}</span>
    </div>
);


export default function WeatherWidget() {
  const { selectedCircuit } = useSimulation();
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [localTime, setLocalTime] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchWeather = async () => {
      if (!selectedCircuit.location) return;
      setLoading(true);
      setError(null);
      setWeatherData(null);
      
      try {
        const result = await getWeatherFlow({
          lat: selectedCircuit.location.lat,
          lon: selectedCircuit.location.lon,
        });

        if ('error' in result) {
            setError(result.error);
        } else {
            setWeatherData(result);
        }
      } catch (e: any) {
        setError(e.message || 'Failed to fetch weather');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    // Refresh weather every 5 minutes
    const weatherInterval = setInterval(fetchWeather, 5 * 60 * 1000);

    return () => clearInterval(weatherInterval);
  }, [selectedCircuit]);
  
  useEffect(() => {
    const updateLocalTime = () => {
        const now = new Date();
        const localTzOffset = now.getTimezoneOffset() * 60; // in seconds
        
        // weatherData.timezone is the shift in seconds from UTC
        const circuitTimestamp = (now.getTime() / 1000) + (weatherData?.timezone ?? 0) + localTzOffset;

        const circuitDate = new Date(circuitTimestamp * 1000);

        const timeString = circuitDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' });
        setLocalTime(timeString);
    }

    updateLocalTime();
    const timeInterval = setInterval(updateLocalTime, 60000);

    return () => clearInterval(timeInterval);
  }, [weatherData]);

    const renderContent = () => {
        if (loading) {
            return (
                <div className="flex items-center gap-4">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <div className="space-y-1">
                        <Skeleton className="h-4 w-[100px]" />
                        <Skeleton className="h-3 w-[60px]" />
                    </div>
                </div>
            )
        }

        if (error) {
            return (
                <div className="flex items-center gap-2 text-destructive text-xs">
                    <AlertTriangle size={16} />
                    <span>{error}</span>
                </div>
            )
        }

        if (weatherData) {
            return (
                 <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <motion.div
                            key={weatherData.icon}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Image src={weatherData.icon} alt={weatherData.condition} width={40} height={40} unoptimized />
                        </motion.div>
                        <div className="flex items-baseline">
                            <motion.div 
                                key={weatherData.temp}
                                className="text-xl font-bold"
                                initial={{ y: 5, opacity: 0 }}
                                animate={{ y: 0, opacity: 1, transition: { duration: 0.5 } }}
                            >
                                {Math.round(weatherData.temp)}°
                            </motion.div>
                            <span className="text-sm text-muted-foreground capitalize ml-2">{weatherData.condition}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 border-l border-border/30 pl-3">
                        <WeatherInfo icon={<Droplets size={14} />} value={`${weatherData.humidity}%`} label="Humidity" />
                        <WeatherInfo icon={<Wind size={14} />} value={`${Math.round(weatherData.windSpeed * 3.6)} km/h`} label="Wind" />
                    </div>
                    
                    {localTime && (
                        <div className="flex items-center gap-1.5 text-muted-foreground text-xs border-l border-border/30 pl-3">
                            <Clock4 size={12} />
                            <span>{localTime}</span>
                        </div>
                    )}
                </div>
            );
        }
        return null;
    }

  return (
    <AnimatePresence>
        <motion.div
            key={selectedCircuit.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-fit min-h-[52px] rounded-lg bg-zinc-900/80 p-2 border border-border/30 shadow-lg flex items-center"
        >
           {renderContent()}
        </motion.div>
    </AnimatePresence>
  );
}
