"use client";

import { useState, useEffect } from 'react';
import { useSimulation } from '@/context/simulation-context';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import Image from 'next/image';
import { WifiOff, Wind, Droplets, Clock } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { getWeatherFlow, WeatherData } from '@/app/api/weather/flow';
import { AnimatePresence, motion } from 'framer-motion';

const MiniChart = ({ data }: { data: { temp: number }[] }) => (
  <ResponsiveContainer width="100%" height={20}>
    <AreaChart data={data}>
      <defs>
        <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
        </linearGradient>
      </defs>
      <Area
        type="monotone"
        dataKey="temp"
        stroke="hsl(var(--primary))"
        fill="url(#tempGradient)"
        strokeWidth={1.5}
      />
    </AreaChart>
  </ResponsiveContainer>
);

const WeatherInfo = ({ icon, value, label }: { icon: React.ReactNode, value: React.ReactNode, label: string }) => (
    <div className="flex items-center gap-2" title={label}>
        <div className="text-primary">{icon}</div>
        <span className="text-xs font-mono">{value}</span>
    </div>
);


export default function WeatherWidget() {
  const { selectedCircuit } = useSimulation();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [tempHistory, setTempHistory] = useState<{ temp: number }[]>([]);
  const [localTime, setLocalTime] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      if (!selectedCircuit.location) return;

      setLoading(true);
      setError(null);

      try {
        const weatherData = await getWeatherFlow(selectedCircuit.location);
        setWeather(weatherData);
        // Keep last 6 updates for sparkline
        setTempHistory(prev => [...prev.slice(-5), { temp: weatherData.temp } ]);
      } catch (err) {
        setError('Weather unavailable');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [selectedCircuit]);
  
  useEffect(() => {
    if (!weather) return;

    const updateLocalTime = () => {
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        const circuitTime = new Date(utc + (weather.timezone * 1000));
        setLocalTime(circuitTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }

    updateLocalTime();
    const interval = setInterval(updateLocalTime, 1000);

    return () => clearInterval(interval);

  }, [weather]);

  if (loading && !weather) {
    return (
      <div className="absolute top-4 right-4 z-10 w-52">
        <Skeleton className="h-[120px] w-full" />
      </div>
    );
  }

  return (
    <AnimatePresence>
        <motion.div
            key={selectedCircuit.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute top-4 right-4 z-10 w-52 rounded-lg bg-background/50 backdrop-blur-sm p-3 border border-border/30 shadow-lg"
        >
        {error ? (
             <div className="flex flex-col items-center justify-center h-full text-center text-destructive gap-2 py-4">
                <WifiOff className="h-6 w-6" />
                <span className="text-sm font-semibold">{error}</span>
                {weather && <span className="text-xs text-muted-foreground">Using stale data</span>}
            </div>
        ) : weather && (
            <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between">
                    <div>
                        <div className="text-3xl font-bold">{Math.round(weather.temp)}°C</div>
                        <div className="text-xs text-muted-foreground capitalize">{weather.condition}</div>
                    </div>
                    <div className="w-12 h-12 relative">
                        <Image src={weather.icon} alt={weather.condition} width={48} height={48} />
                    </div>
                </div>
                 <div className="h-5">
                    <MiniChart data={tempHistory} />
                 </div>
                <div className="grid grid-cols-2 gap-2 mt-1">
                    <WeatherInfo icon={<Wind size={14} />} value={`${weather.windSpeed.toFixed(1)} m/s`} label="Wind" />
                    <WeatherInfo icon={<Droplets size={14} />} value={`${weather.humidity}%`} label="Humidity" />
                    <WeatherInfo icon={<Clock size={14} />} value={localTime} label="Track Time" />
                </div>
            </div>
        )}
        </motion.div>
    </AnimatePresence>
  );
}
