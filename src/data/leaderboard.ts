export type LeaderboardDriver = {
    pos: number;
    change: 'up' | 'down' | 'none';
    shortName: string;
    name: string;
    gap: string;
    tyre: 'H' | 'M' | 'S' | 'I';
    tyreAge: number;
    teamColor: string;
    lapProgress: number;
};

export const initialLeaderboardDrivers: LeaderboardDriver[] = [
    { pos: 1, change: 'none', shortName: 'VER', name: 'Max Verstappen', gap: '+0.000', tyre: 'H', tyreAge: 82, teamColor: '#0600EF', lapProgress: 0 },
    { pos: 2, change: 'none', shortName: 'NOR', name: 'Lando Norris', gap: '+2.145', tyre: 'H', tyreAge: 79, teamColor: '#FF7F11', lapProgress: 0 },
    { pos: 3, change: 'none', shortName: 'PIA', name: 'Oscar Piastri', gap: '+3.502', tyre: 'H', tyreAge: 80, teamColor: '#FF7F11', lapProgress: 0 },
    { pos: 4, change: 'none', shortName: 'SAI', name: 'Carlos Sainz', gap: '+8.911', tyre: 'M', tyreAge: 65, teamColor: '#005AFF', lapProgress: 0 },
    { pos: 5, change: 'none', shortName: 'LEC', name: 'Charles Leclerc', gap: '+9.334', tyre: 'M', tyreAge: 66, teamColor: '#DC0000', lapProgress: 0 },
    { pos: 6, change: 'none', shortName: 'HAM', name: 'Lewis Hamilton', gap: '+12.001', tyre: 'H', tyreAge: 75, teamColor: '#DC0000', lapProgress: 0 },
    { pos: 7, change: 'none', shortName: 'RUS', name: 'George Russell', gap: '+12.876', tyre: 'H', tyreAge: 76, teamColor: '#00D2BE', lapProgress: 0 },
    { pos: 8, change: 'none', shortName: 'HAD', name: 'Isack Hadjar', gap: '+25.101', tyre: 'S', tyreAge: 41, teamColor: '#FF6A00', lapProgress: 0 },
    { pos: 9, change: 'none', shortName: 'ANT', name: 'Kimi Antonelli', gap: '+25.888', tyre: 'M', tyreAge: 58, teamColor: '#00D2BE', lapProgress: 0 },
    { pos: 10, change: 'none', shortName: 'ALO', name: 'Fernando Alonso', gap: '+1 Lap', tyre: 'H', tyreAge: 52, teamColor: '#006F3A', lapProgress: 0 },
];
