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
    { pos
: 15, name: 'Lance Stroll', nationality: 'CAN', team: 'Aston Martin', points: 32 },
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
