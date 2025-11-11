export type Constructor = {
    id: string;
    name: string;
    base: string;
    team_principal: string;
    car_numbers: string;
    drivers: string[];
    championships: number;
    history: string;
};

export const constructors: Constructor[] = [
    {
        id: 'ferrari',
        name: 'Scuderia Ferrari',
        base: 'Maranello, Italy',
        team_principal: 'Frédéric Vasseur',
        car_numbers: '16, 44',
        drivers: ['Charles Leclerc', 'Lewis Hamilton'],
        championships: 16,
        history: 'The oldest and most successful Formula One team, having competed in every world championship since the 1950 season.'
    },
    {
        id: 'mercedes',
        name: 'Mercedes-AMG Petronas F1 Team',
        base: 'Brackley, United Kingdom',
        team_principal: 'Toto Wolff',
        car_numbers: '63, 12',
        drivers: ['George Russell', 'Kimi Antonelli'],
        championships: 8,
        history: 'Returned as a works team in 2010 and dominated the turbo-hybrid era from 2014 to 2021.'
    },
    {
        id: 'redbull',
        name: 'Oracle Red Bull Racing',
        base: 'Milton Keynes, United Kingdom',
        team_principal: 'Laurent Mekies',
        car_numbers: '1, 11',
        drivers: ['Max Verstappen', 'Sergio Pérez'],
        championships: 6,
        history: 'Known for its cutting-edge aerodynamics and dominant hybrid-era engineering, Red Bull Racing continues its success with Verstappen leading multiple title runs. Since debuting in 2005, the team has secured world titles with both Sebastian Vettel and Max Verstappen, establishing itself as one of Formula 1’s most successful modern constructors.'
    },
    {
        id: 'mclaren',
        name: 'McLaren Formula 1 Team',
        base: 'Woking, United Kingdom',
        team_principal: 'Andrea Stella',
        car_numbers: '4, 81',
        drivers: ['Lando Norris', 'Oscar Piastri'],
        championships: 10,
        history: 'One of the most iconic names in F1, with a rich history of success and legendary drivers. Achieved their 10th Constructors\' Championship in 2025.'
    },
    {
        id: 'astonmartin',
        name: 'Aston Martin Aramco F1 Team',
        base: 'Silverstone, United Kingdom',
        team_principal: 'Mike Krack',
        car_numbers: '14, 18',
        drivers: ['Fernando Alonso', 'Lance Stroll'],
        championships: 0,
        history: 'Rebranded from Racing Point in 2021, the team traces its roots back to Jordan Grand Prix in 1991.'
    },
    {
        id: 'alpine',
        name: 'BWT Alpine F1 Team',
        base: 'Enstone, United Kingdom',
        team_principal: 'Bruno Famin',
        car_numbers: '10, 31',
        drivers: ['Pierre Gasly', 'Esteban Ocon'],
        championships: 2,
        history: 'The team has a long history under various names, most notably as Benetton and Renault, winning championships with Michael Schumacher and Fernando Alonso.'
    },
    {
        id: 'haas',
        name: 'MoneyGram Haas F1 Team',
        base: 'Kannapolis, United States',
        team_principal: 'Ayao Komatsu',
        car_numbers: '20, 87',
        drivers: ['Oliver Bearman', 'Kevin Magnussen'],
        championships: 0,
        history: 'The only American-led team on the grid, Haas joined Formula 1 in 2016, known for its close technical partnership with Ferrari.'
    },
    {
        id: 'williams',
        name: 'Williams Racing',
        base: 'Grove, United Kingdom',
        team_principal: 'James Vowles',
        car_numbers: '2, 23',
        drivers: ['Logan Sargeant', 'Alexander Albon'],
        championships: 9,
        history: 'A legendary team in F1 history, Williams has a storied past of championship success but has faced challenges in recent years. Currently in a revival phase.'
    },
    {
        id: 'sauber',
        name: 'Kick Sauber F1 Team',
        base: 'Hinwil, Switzerland',
        team_principal: 'Alessandro Alunni Bravi',
        car_numbers: '24, 77',
        drivers: ['Zhou Guanyu', 'Valtteri Bottas'],
        championships: 0,
        history: 'Operating under the Alfa Romeo name until 2023, the Sauber team is set to become the Audi works team in 2026.'
    },
    {
        id: 'racingbulls',
        name: 'Visa Cash App RB F1 Team',
        base: 'Faenza, Italy',
        team_principal: 'Alan Permane',
        car_numbers: '3, 22',
        drivers: ['Daniel Ricciardo', 'Yuki Tsunoda'],
        championships: 0,
        history: 'Formerly known as Toro Rosso and AlphaTauri, the team serves as the junior team for Red Bull Racing, focusing on developing new talent.'
    }
];
