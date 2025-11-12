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
        team_principal: 'Christian Horner',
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
        team_principal: 'Laurent Mekies',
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

export const feConstructors: Constructor[] = [
    {
        id: 'abt-cupra',
        name: 'ABT CUPRA Formula E Team',
        base: 'Kempten, Germany',
        team_principal: 'Thomas Biermaier',
        car_numbers: '11, 51',
        drivers: ['Lucas di Grassi', 'Nico Müller'],
        championships: 1, 
        history: 'A stalwart of Formula E since its inception, ABT Sportsline returned to the grid in Season 9 with CUPRA, bringing a rich motorsport heritage.',
        teamColor: '#A70000'
    },
    {
        id: 'andretti',
        name: 'Andretti Formula E',
        base: 'Indianapolis, USA',
        team_principal: 'Roger Griffiths',
        car_numbers: '1, 48, 25',
        drivers: ['Jake Dennis', 'Zane Maloney', 'Norman Nato'],
        championships: 1,
        history: 'A founding team in Formula E, Andretti has been a consistent front-runner, securing the Drivers\' title with Jake Dennis in Season 9.',
        teamColor: '#0057B7'
    },
    {
        id: 'ds-penske',
        name: 'DS Penske',
        base: 'Le Mans, France',
        team_principal: 'Jay Penske',
        car_numbers: '5, 25',
        drivers: ['Jean-Éric Vergne', 'Stoffel Vandoorne'],
        championships: 2,
        history: 'A powerful alliance between DS Automobiles and PENSKE AUTOSPORT, uniting two champions to create a formidable force in Formula E.',
        teamColor: '#FFD700'
    },
    {
        id: 'ert',
        name: 'ERT Formula E Team',
        base: 'Shanghai, China',
        team_principal: 'Alex Hui',
        car_numbers: '4, 6, 33',
        drivers: ['Joel Eriksson', 'Josep Maria Martí', 'Dan Ticktum'],
        championships: 1,
        history: 'Previously known as NIO 333, the team has been part of Formula E since the beginning, winning the inaugural drivers\' championship.',
        teamColor: '#1C1C1C'
    },
    {
        id: 'envision',
        name: 'Envision Racing',
        base: 'Silverstone, UK',
        team_principal: 'Sylvain Filippi',
        car_numbers: '16',
        drivers: ['Sébastien Buemi'],
        championships: 1,
        history: 'Known for its "Race Against Climate Change" initiative, Envision Racing is a highly successful customer team, winning the Teams\' Championship in Season 9.',
        teamColor: '#00A651'
    },
    {
        id: 'jaguar',
        name: 'Jaguar TCS Racing',
        base: 'Coventry, UK',
        team_principal: 'James Barclay',
        car_numbers: '9, 37',
        drivers: ['Mitch Evans', 'Nick Cassidy'],
        championships: 0,
        history: 'A major manufacturer team, Jaguar has been a title contender for several seasons, known for its strong driver pairing and efficient powertrain.',
        teamColor: '#00A19C'
    },
     {
        id: 'mahindra',
        name: 'Mahindra Racing',
        base: 'Banbury, UK',
        team_principal: 'Frederic Bertrand',
        car_numbers: '17, 20',
        drivers: ['Nyck de Vries', 'Edoardo Mortara'],
        championships: 0,
        history: 'A founding team of the series, Mahindra Racing represents India on the global stage of electric racing and has achieved multiple race wins.',
        teamColor: '#E60012'
    },
    {
        id: 'maserati',
        name: 'Maserati MSG Racing',
        base: 'Monaco',
        team_principal: 'James Rossiter',
        car_numbers: '2, 7',
        drivers: ['Felipe Drugovich', 'Maximilian Günther'],
        championships: 0,
        history: 'Returning to single-seater motorsport for the first time in over 60 years, Maserati joined Formula E in Season 9, taking over the Venturi team.',
        teamColor: '#003399'
    },
    {
        id: 'neom-mclaren',
        name: 'NEOM McLaren Formula E Team',
        base: 'Woking, UK',
        team_principal: 'Ian James',
        car_numbers: '3, 8',
        drivers: ['Taylor Barnard', 'Sam Bird'],
        championships: 0,
        history: 'McLaren took over the championship-winning Mercedes-EQ team for the Gen3 era, bringing its iconic papaya brand to the electric series.',
        teamColor: '#FF8700'
    },
    {
        id: 'nissan',
        name: 'Nissan Formula E Team',
        base: 'Le Mans, France',
        team_principal: 'Tommaso Volpe',
        car_numbers: '22, 23',
        drivers: ['Oliver Rowland', 'David Beckmann'],
        championships: 0,
        history: 'Taking over the successful e.dams outfit, Nissan has been a key player in Formula E, known for its innovative powertrain technology.',
        teamColor: '#C3002F'
    },
    {
        id: 'tag-heuer-porsche',
        name: 'TAG Heuer Porsche Formula E Team',
        base: 'Weissach, Germany',
        team_principal: 'Florian Modlinger',
        car_numbers: '13, 94',
        drivers: ['António Félix da Costa', 'Pascal Wehrlein'],
        championships: 0,
        history: 'Joining in Season 6, Porsche has quickly become a front-running team, known for its strong qualifying pace and efficient race car.',
        teamColor: '#D50032'
    }
];
