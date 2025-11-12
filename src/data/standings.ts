export type DriverStanding = {
    pos: number;
    name: string;
    nationality: string;
    team: string;
    points: number;
};

export type ConstructorStanding = {
    pos: number;
    team: string;
    points: number;
};

export const driverStandings: DriverStanding[] = [
    { pos: 1, name: 'Lando Norris', nationality: 'GBR', team: 'McLaren', points: 390 },
    { pos: 2, name: 'Oscar Piastri', nationality: 'AUS', team: 'McLaren', points: 366 },
    { pos: 3, name: 'Max Verstappen', nationality: 'NED', team: 'Red Bull Racing', points: 341 },
    { pos: 4, name: 'George Russell', nationality: 'GBR', team: 'Mercedes', points: 276 },
    { pos: 5, name: 'Charles Leclerc', nationality: 'MON', team: 'Ferrari', points: 214 },
    { pos: 6, name: 'Lewis Hamilton', nationality: 'GBR', team: 'Ferrari', points: 148 },
    { pos: 7, name: 'Kimi Antonelli', nationality: 'ITA', team: 'Mercedes', points: 122 },
    { pos: 8, name: 'Alexander Albon', nationality: 'THA', team: 'Williams', points: 73 },
    { pos: 9, name: 'Nico Hulkenberg', nationality: 'GER', team: 'Kick Sauber', points: 43 },
    { pos: 10, name: 'Isack Hadjar', nationality: 'FRA', team: 'Racing Bulls', points: 43 },
    { pos: 11, name: 'Oliver Bearman', nationality: 'GBR', team: 'Haas F1 Team', points: 40 },
    { pos: 12, name: 'Fernando Alonso', nationality: 'ESP', team: 'Aston Martin', points: 40 },
    { pos: 13, name: 'Carlos Sainz', nationality: 'ESP', team: 'Williams', points: 38 },
    { pos: 14, name: 'Liam Lawson', nationality: 'NZL', team: 'Racing Bulls', points: 36 },
    { pos: 15, name: 'Lance Stroll', nationality: 'CAN', team: 'Aston Martin', points: 32 },
    { pos: 16, name: 'Esteban Ocon', nationality: 'FRA', team: 'Haas F1 Team', points: 30 },
    { pos: 17, name: 'Yuki Tsunoda', nationality: 'JPN', team: 'Red Bull Racing', points: 28 },
    { pos: 18, name: 'Pierre Gasly', nationality: 'FRA', team: 'Alpine', points: 22 },
    { pos: 19, name: 'Gabriel Bortoleto', nationality: 'BRA', team: 'Kick Sauber', points: 19 },
    { pos: 20, name: 'Franco Colapinto', nationality: 'ARG', team: 'Alpine', points: 0 },
    { pos: 21, name: 'Jack Doohan', nationality: 'AUS', team: 'Alpine', points: 0 },
];

export const constructorStandings: ConstructorStanding[] = [
    { pos: 1, team: 'McLaren', points: 756 },
    { pos: 2, team: 'Mercedes', points: 398 },
    { pos: 3, team: 'Red Bull Racing', points: 366 },
    { pos: 4, team: 'Ferrari', points: 362 },
    { pos: 5, team: 'Williams', points: 111 },
    { pos: 6, team: 'Racing Bulls', points: 82 },
    { pos: 7, team: 'Aston Martin', points: 72 },
    { pos: 8, team: 'Haas F1 Team', points: 70 },
    { pos: 9, team: 'Kick Sauber', points: 62 },
    { pos: 10, team: 'Alpine', points: 22 },
];

export const feDriverStandings: DriverStanding[] = [
    { pos: 1, name: 'Oliver Rowland', nationality: 'GBR', team: 'Nissan Formula E Team', points: 184 },
    { pos: 2, name: 'Nick Cassidy', nationality: 'NZL', team: 'Jaguar TCS Racing', points: 153 },
    { pos: 3, name: 'Pascal Wehrlein', nationality: 'GER', team: 'TAG Heuer Porsche Formula E Team', points: 145 },
    { pos: 4, name: 'Taylor Barnard', nationality: 'GBR', team: 'NEOM McLaren Formula E Team', points: 112 },
    { pos: 5, name: 'António Félix da Costa', nationality: 'POR', team: 'TAG Heuer Porsche Formula E Team', points: 111 },
    { pos: 6, name: 'Jean-Éric Vergne', nationality: 'FRA', team: 'DS Penske', points: 99 },
    { pos: 7, name: 'Jake Dennis', nationality: 'GBR', team: 'Andretti Formula E', points: 93 },
    { pos: 8, name: 'Nyck de Vries', nationality: 'NED', team: 'Mahindra Racing', points: 92 },
    { pos: 9, name: 'Edoardo Mortara', nationality: 'SUI', team: 'Mahindra Racing', points: 88 },
    { pos: 10, name: 'Maximilian Günther', nationality: 'GER', team: 'Maserati MSG Racing', points: 85 },
    { pos: 11, name: 'Dan Ticktum', nationality: 'GBR', team: 'ERT Formula E Team', points: 85 },
    { pos: 12, name: 'Sébastien Buemi', nationality: 'SUI', team: 'Envision Racing', points: 84 },
    { pos: 13, name: 'Mitch Evans', nationality: 'NZL', team: 'Jaguar TCS Racing', points: 74 },
    { pos: 14, name: 'Stoffel Vandoorne', nationality: 'BEL', team: 'DS Penske', points: 62 },
    { pos: 15, name: 'Nico Müller', nationality: 'SUI', team: 'ABT CUPRA Formula E Team', points: 48 },
    { pos: 16, name: 'Jake Hughes', nationality: 'GBR', team: 'NEOM McLaren Formula E Team', points: 40 },
    { pos: 17, name: 'Lucas di Grassi', nationality: 'BRA', team: 'ABT CUPRA Formula E Team', points: 32 },
    { pos: 18, name: 'Sam Bird', nationality: 'GBR', team: 'NEOM McLaren Formula E Team', points: 31 },
    { pos: 19, name: 'Robin Frijns', nationality: 'NED', team: 'Envision Racing', points: 23 },
    { pos: 20, name: 'Norman Nato', nationality: 'FRA', team: 'Andretti Formula E', points: 21 },
    { pos: 21, name: 'Felipe Drugovich', nationality: 'BRA', team: 'Maserati MSG Racing', points: 6 },
    { pos: 22, name: 'Sérgio Sette Câmara', nationality: 'BRA', team: 'ERT Formula E Team', points: 2 },
    { pos: 23, name: 'David Beckmann', nationality: 'GER', team: 'Nissan Formula E Team', points: 1 },
    { pos: 24, name: 'Zane Maloney', nationality: 'BAR', team: 'Andretti Formula E', points: 0 },
];

export const feConstructorStandings: ConstructorStanding[] = [
    { pos: 1, team: 'Jaguar TCS Racing', points: 227 },
    { pos: 2, team: 'TAG Heuer Porsche Formula E Team', points: 256 },
    { pos: 3, team: 'DS Penske', points: 161 },
    { pos: 4, team: 'Nissan Formula E Team', points: 185 },
    { pos: 5, team: 'NEOM McLaren Formula E Team', points: 183 },
    { pos: 6, team: 'Andretti Formula E', points: 114 },
    { pos: 7, team: 'Mahindra Racing', points: 180 },
    { pos: 8, team: 'Envision Racing', points: 107 },
    { pos: 9, team: 'Maserati MSG Racing', points: 91 },
    { pos: 10, team: 'ERT Formula E Team', points: 87 },
    { pos: 11, team: 'ABT CUPRA Formula E Team', points: 80 },
];
