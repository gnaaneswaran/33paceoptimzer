
export type Constructor = {
    id: string;
    name: string;
    base: string;
    team_principal: string;
    car_numbers: string;
    drivers: string[];
    championships: number;
    history: string;
    teamColor: string;
};

export const constructors: Constructor[] = [
    {
        id: 'alpine',
        name: 'Alpine F1 Team',
        base: 'Enstone, United Kingdom',
        team_principal: 'Bruno Famin',
        car_numbers: '10, 43',
        drivers: ['Pierre Gasly', 'Franco Colapinto'],
        championships: 2,
        history: 'The team has a long history under various names, most notably as Benetton and Renault, winning championships with Michael Schumacher and Fernando Alonso.',
        teamColor: '#0052cc'
    },
    {
        id: 'astonmartin',
        name: 'Aston Martin Aramco F1 Team',
        base: 'Silverstone, United Kingdom',
        team_principal: 'Mike Krack',
        car_numbers: '14, 18',
        drivers: ['Fernando Alonso', 'Lance Stroll'],
        championships: 0,
        history: 'Rebranded from Racing Point in 2021, the team traces its roots back to Jordan Grand Prix in 1991.',
        teamColor: '#006F3A'
    },
    {
        id: 'ferrari',
        name: 'Scuderia Ferrari',
        base: 'Maranello, Italy',
        team_principal: 'Frédéric Vasseur',
        car_numbers: '16, 44',
        drivers: ['Charles Leclerc', 'Lewis Hamilton'],
        championships: 16,
        history: 'The oldest and most successful Formula One team, having competed in every world championship since the 1950 season.',
        teamColor: '#DC0000'
    },
    {
        id: 'haas',
        name: 'MoneyGram Haas F1 Team',
        base: 'Kannapolis, United States',
        team_principal: 'Ayao Komatsu',
        car_numbers: '31, 87',
        drivers: ['Esteban Ocon', 'Oliver Bearman'],
        championships: 0,
        history: 'The only American-led team on the grid, Haas joined Formula 1 in 2016, known for its close technical partnership with Ferrari.',
        teamColor: '#B3B3B3'
    },
    {
        id: 'sauber',
        name: 'Kick Sauber F1 Team',
        base: 'Hinwil, Switzerland',
        team_principal: 'Alessandro Alunni Bravi',
        car_numbers: '8, 27',
        drivers: ['Gabriel Bortoleto', 'Nico Hülkenberg'],
        championships: 0,
        history: 'Operating under the Alfa Romeo name until 2023, the Sauber team is set to become the Audi works team in 2026.',
        teamColor: '#00A86B'
    },
    {
        id: 'mclaren',
        name: 'McLaren Formula 1 Team',
        base: 'Woking, United Kingdom',
        team_principal: 'Andrea Stella',
        car_numbers: '4, 81',
        drivers: ['Lando Norris', 'Oscar Piastri'],
        championships: 10,
        history: 'One of the most iconic names in F1, with a rich history of success and legendary drivers. Achieved their 10th Constructors\' Championship in 2025.',
        teamColor: '#FF7F11'
    },
    {
        id: 'mercedes',
        name: 'Mercedes-AMG Petronas F1 Team',
        base: 'Brackley, United Kingdom',
        team_principal: 'Toto Wolff',
        car_numbers: '12, 63',
        drivers: ['Kimi Antonelli', 'George Russell'],
        championships: 8,
        history: 'Returned as a works team in 2010 and dominated the turbo-hybrid era from 2014 to 2021.',
        teamColor: '#00D2BE'
    },
    {
        id: 'redbull',
        name: 'Oracle Red Bull Racing',
        base: 'Milton Keynes, United Kingdom',
        team_principal: 'Laurent Mekies',
        car_numbers: '1, 22',
        drivers: ['Max Verstappen', 'Yuki Tsunoda'],
        championships: 6,
        history: 'Known for its cutting-edge aerodynamics and dominant hybrid-era engineering, Red Bull Racing continues its success with Verstappen leading multiple title runs. Since debuting in 2005, the team has secured world titles with both Sebastian Vettel and Max Verstappen, establishing itself as one of Formula 1’s most successful modern constructors.',
        teamColor: '#0600ef'
    },
    {
        id: 'racingbulls',
        name: 'Visa Cash App RB F1 Team',
        base: 'Faenza, Italy',
        team_principal: 'Alan Permane',
        car_numbers: '30, 37',
        drivers: ['Liam Lawson', 'Isack Hadjar'],
        championships: 0,
        history: 'Formerly known as Toro Rosso and AlphaTauri, the team serves as the junior team for Red Bull Racing, focusing on developing new talent.',
        teamColor: '#FF6A00'
    },
    {
        id: 'williams',
        name: 'Williams Racing',
        base: 'Grove, United Kingdom',
        team_principal: 'James Vowles',
        car_numbers: '23, 55',
        drivers: ['Alexander Albon', 'Carlos Sainz'],
        championships: 9,
        history: 'A legendary team in F1 history, Williams has a storied past of championship success but has faced challenges in recent years. Currently in a revival phase.',
        teamColor: '#005AFF'
    }
];
