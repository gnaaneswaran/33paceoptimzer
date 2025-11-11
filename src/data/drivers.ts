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
    { id: 'verstappen', name: 'Max Verstappen', number: 1, team: 'Red Bull Racing', nationality: 'Dutch', age: 26, wins: 61, poles: 39, podiums: 106, championships: 3 },
    { id: 'perez', name: 'Sergio Pérez', number: 11, team: 'Red Bull Racing', nationality: 'Mexican', age: 34, wins: 6, poles: 3, podiums: 39, championships: 0 },
    { id: 'hamilton', name: 'Lewis Hamilton', number: 44, team: 'Mercedes', nationality: 'British', age: 39, wins: 103, poles: 104, podiums: 197, championships: 7 },
    { id: 'russell', name: 'George Russell', number: 63, team: 'Mercedes', nationality: 'British', age: 26, wins: 1, poles: 2, podiums: 12, championships: 0 },
    { id: 'leclerc', name: 'Charles Leclerc', number: 16, team: 'Ferrari', nationality: 'Monégasque', age: 26, wins: 8, poles: 25, podiums: 41, championships: 0 },
    { id: 'sainz', name: 'Carlos Sainz', number: 55, team: 'Ferrari', nationality: 'Spanish', age: 29, wins: 3, poles: 5, podiums: 23, championships: 0 },
    { id: 'norris', name: 'Lando Norris', number: 4, team: 'McLaren', nationality: 'British', age: 24, wins: 2, poles: 3, podiums: 21, championships: 0 },
    { id: 'piastri', name: 'Oscar Piastri', number: 81, team: 'McLaren', nationality: 'Australian', age: 23, wins: 2, poles: 0, podiums: 4, championships: 0 },
    { id: 'alonso', name: 'Fernando Alonso', number: 14, team: 'Aston Martin', nationality: 'Spanish', age: 42, wins: 32, poles: 22, podiums: 106, championships: 2 },
    { id: 'stroll', name: 'Lance Stroll', number: 18, team: 'Aston Martin', nationality: 'Canadian', age: 25, wins: 0, poles: 1, podiums: 3, championships: 0 },
    { id: 'ocon', name: 'Esteban Ocon', number: 31, team: 'Alpine', nationality: 'French', age: 27, wins: 1, poles: 0, podiums: 3, championships: 0 },
    { id: 'gasly', name: 'Pierre Gasly', number: 10, team: 'Alpine', nationality: 'French', age: 28, wins: 1, poles: 0, podiums: 4, championships: 0 },
    { id: 'albon', name: 'Alexander Albon', number: 23, team: 'Williams', nationality: 'Thai', age: 28, wins: 0, poles: 0, podiums: 2, championships: 0 },
    { id: 'sargeant', name: 'Logan Sargeant', number: 2, team: 'Williams', nationality: 'American', age: 23, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'tsunoda', name: 'Yuki Tsunoda', number: 22, team: 'RB F1 Team', nationality: 'Japanese', age: 24, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'ricciardo', name: 'Daniel Ricciardo', number: 3, team: 'RB F1 Team', nationality: 'Australian', age: 34, wins: 8, poles: 3, podiums: 32, championships: 0 },
    { id: 'bottas', name: 'Valtteri Bottas', number: 77, team: 'Sauber', nationality: 'Finnish', age: 34, wins: 10, poles: 20, podiums: 67, championships: 0 },
    { id: 'zhou', name: 'Zhou Guanyu', number: 24, team: 'Sauber', nationality: 'Chinese', age: 25, wins: 0, poles: 0, podiums: 0, championships: 0 },
    { id: 'magnussen', name: 'Kevin Magnussen', number: 20, team: 'Haas F1 Team', nationality: 'Danish', age: 31, wins: 0, poles: 1, podiums: 1, championships: 0 },
    { id: 'hulkenberg', name: 'Nico Hülkenberg', number: 27, team: 'Haas F1 Team', nationality: 'German', age: 36, wins: 0, poles: 1, podiums: 0, championships: 0 },
];
