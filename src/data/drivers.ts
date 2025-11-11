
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
    { id: 'verstappen', name: 'Max Verstappen', number: 1, team: 'Red Bull Racing', nationality: 'Dutch', age: 28, wins: 68, poles: 47, podiums: 106, championships: 4 },
    { id: 'perez', name: 'Sergio Pérez', number: 11, team: 'Red Bull Racing', nationality: 'Mexican', age: 34, wins: 6, poles: 3, podiums: 39, championships: 0 },
    { id: 'hamilton', name: 'Lewis Hamilton', number: 44, team: 'Ferrari', nationality: 'British', age: 40, wins: 103, poles: 104, podiums: 197, championships: 7 },
    { id: 'russell', name: 'George Russell', number: 63, team: 'Mercedes-AMG Petronas F1 Team', nationality: 'British', age: 27, wins: 2, poles: 3, podiums: 12, championships: 0 },
    { id: 'leclerc', name: 'Charles Leclerc', number: 16, team: 'Ferrari', nationality: 'Monégasque', age: 28, wins: 8, poles: 25, podiums: 41, championships: 0 },
    { id: 'sainz', name: 'Carlos Sainz', number: 55, team: 'Ferrari', nationality: 'Spanish', age: 29, wins: 3, poles: 5, podiums: 23, championships: 0 },
    { id: 'norris', name: 'Lando Norris', number: 4, team: 'McLaren', nationality: 'British', age: 25, wins: 2, poles: 3, podiums: 21, championships: 0 },
    { id: 'piastri', name: 'Oscar Piastri', number: 81, team: 'McLaren', nationality: 'Australian', age: 24, wins: 2, poles: 0, podiums: 4, championships: 0 },
    { id: 'alonso', name: 'Fernando Alonso', number: 14, team: 'Aston Martin', nationality: 'Spanish', age: 43, wins: 32, poles: 22, podiums: 106, championships: 2 },
    { id: 'stroll', name: 'Lance Stroll', number: 18, team: 'Aston Martin', nationality: 'Canadian', age: 26, wins: 0, poles: 1, podiums: 3, championships: 0 },
    { id: 'ocon', name: 'Esteban Ocon', number: 31, team: 'Alpine', nationality: 'French', age: 29, wins: 1, poles: 0, podiums: 3, championships: 0 },
    { id: 'gasly', name: 'Pierre Gasly', number: 10, team: 'Alpine', nationality: 'French', age: 29, wins: 1, poles: 0, podiums: 4, championships: 0 },
    { id: 'albon', name: 'Alexander Albon', number: 23, team: 'Williams Racing', nationality: 'Thai-British', age: 29, wins: 0, poles: 0, podiums: 2, championships: 0 },
    { id: 'tsunoda', name: 'Yuki Tsunoda', number: 22, team: 'Red Bull Racing', nationality: 'Japanese', age: 25, wins: 0, poles: 0, podiums: 1, championships: 0 },
    { id: 'ricciardo', name: 'Daniel Ricciardo', number: 3, team: 'Visa Cash App RB F1 Team', nationality: 'Australian', age: 34, wins: 8, poles: 3, podiums: 32, championships: 0 },
    { id: 'bottas', name: 'Valtteri Bottas', number: 77, team: 'Kick Sauber F1 Team', nationality: 'Finnish', age: 36, wins: 10, poles: 20, podiums: 67, championships: 0 },
    { id: 'zhou', name: 'Zhou Guanyu', number: 24, team: 'Kick Sauber F1 Team', nationality: 'Chinese', age: 25, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'magnussen', name: 'Kevin Magnussen', number: 20, team: 'MoneyGram Haas F1 Team', nationality: 'Danish', age: 31, wins: 0, poles: 1, podiums: 1, championships: 0 },
    { id: 'hulkenberg', name: 'Nico Hülkenberg', number: 27, team: 'Kick Sauber F1 Team', nationality: 'German', age: 38, wins: 0, poles: 1, podiums: 0, championships: 0 },
    { id: 'antonelli', name: 'Kimi Antonelli', number: 12, team: 'Mercedes-AMG Petronas F1 Team', nationality: 'Italian', age: 19, wins: 0, poles: 0, podiums: 0, championships: 0 }
];
