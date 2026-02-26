// src/data/mockData.ts
export interface Technology {
    id: string;
    name: string;
    description: string;
    icon: string; 
}

export const technologies: Technology[] = [
    {
        id: '1',
        name: 'React Native',
        description: 'Framework para desarrollo móvil multiplataforma',
        icon: 'react',
    },
    {
        id: '2',
        name: 'TypeScript',
        description: 'JavaScript con tipos estáticos',
        icon: 'language-typescript',
    },
    {
        id: '3',
        name: 'Expo',
        description: 'Plataforma para desarrollo con React Native',
        icon: 'flash',
    },
    {
        id: '4',
        name: 'React Navigation',
        description: 'Navegación para aplicaciones React Native',
        icon: 'compass-outline',
    },
    {
        id: '5',
        name: 'Laravel',
        description: 'Framework PHP para artesanos de la web',
        icon: 'laravel',
    },
    {
        id: '6',
        name: 'Vue.js',
        description: 'Framework progresivo de JavaScript',
        icon: 'vuejs',
    },
];
