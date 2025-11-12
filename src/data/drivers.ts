export type Driver = {
    id: string;
    name: string;
    number: number;
    team: string;
    nationality: string;
    age: number;
    wins: number;
    poles: number;
    podiums: number;
    championships: number;
};

export const drivers: Driver[] = [
    { id: 'albon', name: 'Alexander Albon', number: 23, team: 'Williams Racing', nationality: 'Thai-British', age: 29, wins: 0, poles: 0, podiums: 2, championships: 0 },
    { id: 'sainz', name: 'Carlos Sainz', number: 55, team: 'Williams Racing', nationality: 'Spanish', age: 29, wins: 3, poles: 5, podiums: 23, championships: 0 },
    { id: 'leclerc', name: 'Charles Leclerc', number: 16, team: 'Ferrari', nationality: 'Monégasque', age: 28, wins: 8, poles: 25, podiums: 41, championships: 0 },
    { id: 'ocon', name: 'Esteban Ocon', number: 31, team: 'MoneyGram Haas F1 Team', nationality: 'French', age: 29, wins: 1, poles: 0, podiums: 3, championships: 0 },
    { id: 'alonso', name: 'Fernando Alonso', number: 14, team: 'Aston Martin', nationality: 'Spanish', age: 43, wins: 32, poles: 22, podiums: 106, championships: 2 },
    { id: 'colapinto', name: 'Franco Colapinto', number: 43, team: 'Alpine F1 Team', nationality: 'Argentine', age: 22, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'bortoleto', name: 'Gabriel Bortoleto', number: 8, team: 'Kick Sauber F1 Team', nationality: 'Brazilian', age: 20, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'russell', name: 'George Russell', number: 63, team: 'Mercedes-AMG Petronas F1 Team', nationality: 'British', age: 27, wins: 2, poles: 3, podiums: 12, championships: 0 },
    { id: 'hadjar', name: 'Isack Hadjar', number: 37, team: 'Visa Cash App RB F1 Team', nationality: 'French', age: 20, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'antonelli', name: 'Kimi Antonelli', number: 12, team: 'Mercedes-AMG Petronas F1 Team', nationality: 'Italian', age: 19, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'stroll', name: 'Lance Stroll', number: 18, team: 'Aston Martin', nationality: 'Canadian', age: 26, wins: 0, poles: 1, podiums: 3, championships: 0 },
    { id: 'hamilton', name: 'Lewis Hamilton', number: 44, team: 'Ferrari', nationality: 'British', age: 40, wins: 103, poles: 104, podiums: 197, championships: 7 },
    { id: 'lawson', name: 'Liam Lawson', number: 30, team: 'Visa Cash App RB F1 Team', nationality: 'New Zealander', age: 23, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'norris', name: 'Lando Norris', number: 4, team: 'McLaren', nationality: 'British', age: 25, wins: 2, poles: 3, podiums: 21, championships: 0 },
    { id: 'verstappen', name: 'Max Verstappen', number: 1, team: 'Red Bull Racing', nationality: 'Dutch', age: 28, wins: 68, poles: 47, podiums: 106, championships: 4 },
    { id: 'hulkenberg', name: 'Nico Hülkenberg', number: 27, team: 'Kick Sauber F1 Team', nationality: 'German', age: 38, wins: 0, poles: 1, podiums: 0, championships: 0 },
    { id: 'bearman', name: 'Oliver Bearman', number: 87, team: 'MoneyGram Haas F1 Team', nationality: 'British', age: 20, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'piastri', name: 'Oscar Piastri', number: 81, team: 'McLaren', nationality: 'Australian', age: 24, wins: 2, poles: 0, podiums: 4, championships: 0 },
    { id: 'gasly', name: 'Pierre Gasly', number: 10, team: 'Alpine F1 Team', nationality: 'French', age: 29, wins: 1, poles: 0, podiums: 4, championships: 0 },
    { id: 'tsunoda', name: 'Yuki Tsunoda', number: 22, team: 'Red Bull Racing', nationality: 'Japanese', age: 25, wins: 0, poles: 0, podiums: 1, championships: 0 }
];

export const feDrivers: Driver[] = [
    { id: 'dacosta', name: 'António Félix da Costa', number: 13, team: 'TAG Heuer Porsche', nationality: 'Portuguese', age: 33, wins: 8, poles: 4, podiums: 19, championships: 1 },
    { id: 'ticktum', name: 'Dan Ticktum', number: 33, team: 'ERT Formula E Team', nationality: 'British', age: 25, wins: 0, poles: 1, podiums: 1, championships: 0 },
    { id: 'mortara', name: 'Edoardo Mortara', number: 48, team: 'Mahindra Racing', nationality: 'Swiss-Italian', age: 37, wins: 6, poles: 2, podiums: 13, championships: 0 },
    { id: 'dennis', name: 'Jake Dennis', number: 1, team: 'Andretti Formula E', nationality: 'British', age: 29, wins: 6, poles: 4, podiums: 14, championships: 1 },
    { id: 'hughes', name: 'Jake Hughes', number: 5, team: 'NEOM McLaren', nationality: 'British', age: 30, wins: 0, poles: 2, podiums: 0, championships: 0 },
    { id: 'daravula', name: 'Jehan Daruvala', number: 18, team: 'Maserati MSG Racing', nationality: 'Indian', age: 26, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'vergne', name: 'Jean-Éric Vergne', number: 25, team: 'DS PENSKE', nationality: 'French', age: 34, wins: 11, poles: 15, podiums: 33, championships: 2 },
    { id: 'digrassi', name: 'Lucas di Grassi', number: 11, team: 'ABT CUPRA', nationality: 'Brazilian', age: 40, wins: 13, poles: 4, podiums: 41, championships: 1 },
    { id: 'gunther', name: 'Maximilian Günther', number: 7, team: 'Maserati MSG Racing', nationality: 'German', age: 27, wins: 5, poles: 1, podiums: 6, championships: 0 },
    { id: 'evans', name: 'Mitch Evans', number: 9, team: 'Jaguar TCS Racing', nationality: 'New Zealander', age: 30, wins: 11, poles: 4, podiums: 26, championships: 0 },
    { id: 'cassidy', name: 'Nick Cassidy', number: 10, team: 'Jaguar TCS Racing', nationality: 'New Zealander', age: 30, wins: 5, poles: 5, podiums: 13, championships: 0 },
    { id: 'muller', name: 'Nico Müller', number: 51, team: 'ABT CUPRA', nationality: 'Swiss', age: 32, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'nato', name: 'Norman Nato', number: 27, team: 'Andretti Formula E', nationality: 'French', age: 32, wins: 1, poles: 0, podiums: 3, championships: 0 },
    { id: 'devries', name: 'Nyck de Vries', number: 21, team: 'Mahindra Racing', nationality: 'Dutch', age: 29, wins: 4, poles: 2, podiums: 8, championships: 1 },
    { id: 'rowland', name: 'Oliver Rowland', number: 22, team: 'Nissan', nationality: 'British', age: 32, wins: 2, poles: 6, podiums: 7, championships: 0 },
    { id: 'wehrlein', name: 'Pascal Wehrlein', number: 94, team: 'TAG Heuer Porsche', nationality: 'German', age: 30, wins: 4, poles: 4, podiums: 6, championships: 0 },
    { id: 'frijns', name: 'Robin Frijns', number: 4, team: 'Envision Racing', nationality: 'Dutch', age: 33, wins: 2, poles: 1, podiums: 13, championships: 0 },
    { id: 'fenestraz', name: 'Sacha Fenestraz', number: 23, team: 'Nissan', nationality: 'French-Argentine', age: 25, wins: 0, poles: 1, podiums: 0, championships: 0 },
    { id: 'bird', name: 'Sam Bird', number: 8, team: 'NEOM McLaren', nationality: 'British', age: 37, wins: 12, poles: 6, podiums: 27, championships: 0 },
    { id: 'buemi', name: 'Sébastien Buemi', number: 16, team: 'Envision Racing', nationality: 'Swiss', age: 36, wins: 13, poles: 16, podiums: 31, championships: 1 },
    { id: 'setacamara', name: 'Sérgio Sette Câmara', number: 3, team: 'ERT Formula E Team', nationality: 'Brazilian', age: 26, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'vandoorne', name: 'Stoffel Vandoorne', number: 2, team: 'DS PENSKE', nationality: 'Belgian', age: 32, wins: 3, poles: 5, podiums: 12, championships: 1 },
];