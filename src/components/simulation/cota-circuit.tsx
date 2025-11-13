
// COTA (Circuit of The Americas) track SVG
// Centerline path data has been simplified and optimized for animation.

import React from 'react';
import type { LeaderboardDriver } from '@/data/leaderboard';
import { useSimulation } from '@/context/simulation-context';

export const CotaCircuit = ({ drivers }: { drivers: LeaderboardDriver[] }) => {
    const baseDuration = 60;
    const { simulationSpeed, isPaused } = useSimulation();

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 600 450"
        aria-label="Circuit of The Americas Track Map"
        preserveAspectRatio="xMidYMid meet"
        width="100%"
        height="100%"
      >
        <g>
            {/* Track Surface */}
            <path
            d="M 520,39 L 517,37 L 508,39 L 449,86 L 402,119 L 345,154 L 283,187 L 271,196 L 271,202 L 282,210 L 282,214 L 275,219 L 269,218 L 258,221 L 254,229 L 259,236 L 288,258 L 293,264 L 295,271 L 294,281 L 280,297 L 268,301 L 257,300 L 219,277 L 210,273 L 205,273 L 196,279 L 161,314 L 153,324 L 154,332 L 168,339 L 294,376 L 331,385 L 345,385 L 349,380 L 349,376 L 321,341 L 318,335 L 318,326 L 350,276 L 351,256 L 361,245 L 365,237 L 363,212 L 366,204 L 378,194 L 411,195 L 418,187 L 431,161 L 436,159 L 440,150 L 520,39 Z"
            fill="none"
            stroke="#333"
            strokeWidth="20"
            strokeLinecap="round"
            strokeLinejoin="round"
            />

            {/* Racing Centerline (hidden, for animation path) */}
            <path
            id="centerline"
            d="M 520,39 L 517,37 L 508,39 L 449,86 L 402,119 L 345,154 L 283,187 L 271,196 L 271,202 L 282,210 L 282,214 L 275,219 L 269,218 L 258,221 L 254,229 L 259,236 L 288,258 L 293,264 L 295,271 L 294,281 L 280,297 L 268,301 L 257,300 L 219,277 L 210,273 L 205,273 L 196,279 L 161,314 L 153,324 L 154,332 L 168,339 L 294,376 L 331,385 L 345,385 L 349,380 L 349,376 L 321,341 L 318,335 L 318,326 L 350,276 L 351,256 L 361,245 L 365,237 L 363,212 L 366,204 L 378,194 L 411,195 L 418,187 L 431,161 L 436,159 L 440,150 L 520,39 Z"
            fill="none"
            stroke="transparent"
            strokeWidth="1"
            />

            {/* Pit Lane */}
            <path
            d="M 168,342 C 200,350 250,360 294,379"
            fill="none"
            stroke="#555"
            strokeWidth="2"
            strokeDasharray="4, 4"
            />

            {/* Start/Finish Line */}
            <line x1="160" y1="335" x2="175" y2="345" stroke="white" strokeWidth="2" />
            <text x="155" y="335" fill="white" fontSize="10" textAnchor="end" fontFamily="monospace">S/F</text>

            {/* Sectors Markers - approximate positions */}
            <line x1="318" y1="316" x2="318" y2="336" stroke="rgba(255, 0, 0, 0.7)" strokeWidth="2" />
            <text x="322" y="316" fill="rgba(255, 0, 0, 0.7)" fontSize="10" fontFamily="monospace">S1</text>
            <line x1="518" y1="48" x2="522" y2="30" stroke="rgba(0, 0, 255, 0.7)" strokeWidth="2" />
            <text x="525" y="30" fill="rgba(0, 0, 255, 0.7)" fontSize="10" fontFamily="monospace">S2</text>
            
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
