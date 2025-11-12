import React from 'react';
import type { LeaderboardDriver } from '@/data/leaderboard';
import { useSimulation } from '@/context/simulation-context';

export const GillesVilleneuveCircuit = ({ drivers }: { drivers: LeaderboardDriver[] }) => {
    const baseDuration = 50;
    const { simulationSpeed, isPaused } = useSimulation();

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 525 350"
            aria-label="Circuit Gilles Villeneuve Track Map"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
        >
            <g>
                <g strokeMiterlimit="10">
                    <path
                        id="centerline"
                        stroke="#333"
                        strokeWidth="15"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        d="m430.35 12.247c10.4-2.2 20 4.6 26.101 12.4 8.699 11.6 13.8 25.3 19.3 38.6 2.2 4.9 3.6 10.6 7.9 14.2 4.399 1.4 8.6-1.7 12.899-0.9 2.8 0.8 5.2 2.8 6.5 5.4 3.8 7.3 6.2 15.2 7.8 23.3 0.301 4.6 0.2 9.2 0 13.8-1.5 9.8-6.6 19.3-14.699 25.1-5.101 4-11.101 6.7-17 9.2-109.3 50.4-218.6 100.7-327.9 151-4.7 2.1-9.2 4.699-14.2 5.801-3.9 0.1-8.2 0.6-11.7-1.4-4.3-1.9-6.9-5.9-9.5-9.6-4.4-5.701-8.9-12.201-16-14.801-4 0.1-8.5-0.9-12.2 1.1-6.1 2.801-12.4 5.6-19.2 5.9-7.4 0.5-15.2 0.5-22.1-2.6-12.4-4.6-22.2-14.6-27.7-26.5-6-12.301-8.2-26.701-4.4-40 3.3-14.4 13.6-26.5 26.1-33.9 5.4-3.199 11.2-5.5 16.8-8.199 20.1-9.701 40.3-18.901 60.3-28.701 4.8-2.2 10.4-4.2 15.6-2.3 7.9 2.1 12.3 10 14.3 17.4 3.5 14.499 0.2 30.8-9.6 42.2-4.8 5.699-11.8 8.5-18.3 11.799-11 6-22.4 11.4-33.4 17.5-2 1.301-4.2 3.301-3.8 6-0.6 3.5 2.7 6.301 5.9 6.701 7.4 1.5 15 1.9 22.5 3 3.8 1.199 7.9 0.5 11.7 1.799 5.9 0.5 11.7 1.9 17.6 1.9 16.1 2.9 33.4 1.301 47.9-6.6 6.1-2.9 12.2-5.6 18.1-8.801 2.8-1.5 5.6-4.299 4.7-7.799-1.6-5.701-4.7-10.801-6.3-16.4-1.7-7.9-0.2-15.9-0.5-23.9 1.7-8.9 0.9-18 2.6-26.799 0.5-4.4-0.4-8.8 0.7-13.1 1.4-6 0.2-12.2 1.4-18.3 0.3-7.7 3-16 9.6-20.6 6.7-5.4 15.8-6.3 24-5 6.8-0.3 13.3 1.9 20 1.4 4.3-0.3 8.5 1.5 12.9 1.4 5.7-0.3 11.3 0.9 17 1.3 4.101 0.1 8.2 0.1 12.2 1 4.6 1 9.3-0.2 13.8 0.9 6.2 1.4 12.7 0.4 18.9 1.6 5.7 1.4 11.7-0.1 17.399 1.5 4.7 1.2 9.601-0.2 14.3 0.9 7.001 1.4 14.101 0.5 21 2 4.4 0.8 9-0.2 13.4 0.8 3.9 0.9 8 1.2 12 0.8 1.6-0.8 2.7-2.3 3.7-3.8 0-2.2-1.8-4-2.8-5.9-6.301-9-12.7-17.9-19.101-26.8-4.699-6.5-13-9.5-20.8-8.6-8.8-1-17.5-5.9-21.7-13.8-7-11.9-3.8-28.9 7.7-36.7 5.8-4.2 13-5.7 19.9-6.5 8.7-2.2 17.6-3 26.3-5.1 7.4-1.303 14.8-2.303 22.1-4.303z"
                    />
                </g>
                <g style={{ animationPlayState: isPaused ? 'paused' : 'running' }}>
                  {drivers.map((driver, index) => (
                      <g key={driver.shortName}>
                        <circle r="6" fill={driver.teamColor} opacity="0.8">
                            <animateMotion dur={`${(baseDuration + index * 0.4) / simulationSpeed}s`} begin={`-${index * 0.5}s`} repeatCount="indefinite" rotate="auto">
                                <mpath href="#centerline" />
                            </animateMotion>
                        </circle>
                        <text fill="white" fontSize="7" fontFamily="monospace" textAnchor="middle" dy="2.5">
                            <animateMotion dur={`${(baseDuration + index * 0.4) / simulationSpeed}s`} begin={`-${index * 0.5}s`} repeatCount="indefinite" rotate="auto">
                                <mpath href="#centerline" />
                            </animateMotion>
                            {driver.shortName}
                        </text>
                      </g>
                  ))}
                </g>
            </g>
        </svg>
    );
}
