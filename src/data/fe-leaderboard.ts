
export type FELaderboardDriver = {
    pos: number;
    change: 'up' | 'down' | 'none';
    shortName: string;
    name: string;
    gap: string;
    batterySoC: number;
    powerMode: 'RACE' | 'ATTACK' | 'LOW';
    teamColor: string;
};

export const initialFELeaderboardDrivers: FELaderboardDriver[] = [
    { pos: 1, change: 'none', shortName: 'DEV', name: 'Nyck de Vries', gap: '+0.000', batterySoC: 98, powerMode: 'RACE', teamColor: '#D72718' },
    { pos: 2, change: 'none', shortName: 'VAN', name: 'Stoffel Vandoorne', gap: '+0.881', batterySoC: 99, powerMode: 'RACE', teamColor: '#C2A352' },
    { pos: 3, change: 'none', shortName: 'EVA', name: 'Mitch Evans', gap: '+1.245', batterySoC: 97, powerMode: 'RACE', teamColor: '#000000' },
    { pos: 4, change: 'none', shortName: 'CAS', name: 'Nick Cassidy', gap: '+1.988', batterySoC: 97, powerMode: 'RACE', teamColor: '#000000' },
    { pos: 5, change: 'none', shortName: 'DEN', name: 'Jake Dennis', gap: '+2.502', batterySoC: 96, powerMode: 'ATTACK', teamColor: '#D30018' },
    { pos: 6, change: 'none', shortName: 'WEH', name: 'Pascal Wehrlein', gap: '+3.111', batterySoC: 95, powerMode: 'RACE', teamColor: '#FFFFFF' },
    { pos: 7, change: 'none', shortName: 'DAC', name: 'António Félix da Costa', gap: '+3.876', batterySoC: 95, powerMode: 'RACE', teamColor: '#FFFFFF' },
    { pos: 8, change: 'none', shortName: 'BUE', name: 'Sébastien Buemi', gap: '+4.500', batterySoC: 92, powerMode: 'RACE', teamColor: '#00F5B4' },
    { pos: 9, change: 'none', shortName: 'ROW', name: 'Oliver Rowland', gap: '+5.100', batterySoC: 90, powerMode: 'RACE', teamColor: '#E20000' },
    { pos: 10, change: 'none', shortName: 'GUN', name: 'Maximilian Günther', gap: '+5.800', batterySoC: 88, powerMode: 'LOW', teamColor: '#0047AB' },
];
