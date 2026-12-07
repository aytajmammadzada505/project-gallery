export interface Project {
    id: number;
    title: string;
    description: string;
    category: string;
    techology?: string;
    githubLink?: string;
}

export const Categories: string[] = [
    'All',
    'React ve JavaScript layiheleri',
    'interface ve JavaScript layiheleri',
];

export const Projects: Project[] = [
    {
        id: 1,
        title: 'Redux',
        description: 'Redux ile state idarə etmək və komponentlər arasında məlumat paylaşmaq',
        techology: 'React, Redux, JavaScript',
        category: 'React ve JavaScript layiheleri',
        githubLink: 'https://github.com/aytajmammadzada505/redux'
    }, {
        id: 2,
        title: 'Router',
        description: 'Səhifələr arasında keçid etmək və URL-ləri idarə etmək üçün React Router istifadə etmək',
        techology: 'React, JavaScript',
        category: 'React ve JavaScript layiheleri',
        githubLink: 'https://github.com/aytajmammadzada505/routes'
    },
    {
        id: 3,
        title: 'Next.js',
        description: 'Next js əsaslı layihə',
        techology: 'Next.js, CSS',
        category: 'React ve JavaScript layiheleri',
        githubLink: 'https://github.com/aytajmammadzada505/nextjs'
    },
    {
        id: 4,
        title: 'Colors',
        description: 'Rənglərlə işləyən interaktiv layihə',
        techology: 'JavaScript, HTML, CSS',
        category: 'interface ve JavaScript layiheleri',
        githubLink: 'https://github.com/aytajmammadzada505/colors'
    },
    {
        id: 5,
        title: 'Theme',
        description: `White və Dark mode arasında keçid etmək üçün interaktiv layihə`,
        techology: 'JavaScript, HTML, CSS',
        category: 'interface ve JavaScript layiheleri',
        githubLink: 'https://github.com/aytajmammadzada505/theme'
    },
    {
        id: 6,
        title: 'React',
        description: 'React əsaslı layihə',
        techology: 'React, JavaScript',
        category: 'React ve JavaScript layiheleri',
        githubLink: 'https://github.com/aytajmammadzada505/Reactest'
    }]