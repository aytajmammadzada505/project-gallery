export interface Project {
    id: number;
    title: string;
    description: string;
    category: string;
}

export const Categories: string[] = [
    'All',
    'Marvel Seriallari',
    'Marvel Filmleri'
];

export const Projects: Project[] = [
    {
        id: 1,
        title: 'Loki',
        description: 'The Time Variance Authority (TVA) and branching timelines',
        category: 'Marvel Seriallari'
    }, {
        id: 2,
        title: 'WandaVision',
        description: 'Strange sitcom-style events unfold in the town of Westview',
        category: 'Marvel Seriallari'
    },
    {
        id: 3,
        title: 'Avengers: Endgame',
        description: 'The Avengers face Thanos in the final battle to undo his actions',
        category: 'Marvel Filmleri'
    },
    {
        id: 4,
        title: 'Spider-Man: No Way Home',
        description: 'The multiverse breaks open, bringing visitors from other worlds',
        category: 'Marvel Filmleri'
    },
    {
        id: 5,
        title: 'Black Panther',
        description: 'A new king protects his technologically advanced nation',
        category: 'Marvel Filmleri'
    }, 
    {
        id: 6,
        title: 'Doctor Strange',
        description: 'A brilliant surgeon explores the mystical arts after a career-ending accident',
        category: 'Marvel Filmleri'
    },
    {
        id: 7,
        title: 'Agatha All Along',
        description: 'Agatha Harkness begins a dangerous journey down the Witches\' Road',
        category: 'Marvel Seriallari'
    },
    {
        id: 8,
        title: 'VisionQuest',
        description: 'Vision searches for answers about his identity and his purpose',
        category: 'Marvel Seriallari'
    },
    {
        id: 9,
        title: 'Daredevil: Born Again',
        description: 'Matt Murdock faces a dangerous conflict between justice and power',
        category: 'Marvel Seriallari'
    },
    {
        id: 10,
        title: 'Deadpool & Wolverine',
        description: 'A reluctant partnership puts two unlikely heroes on a mission that changes both worlds',
        category: 'Marvel Filmleri'
    }
];
