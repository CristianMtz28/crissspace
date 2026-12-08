import { SiPlaystation } from 'react-icons/si';
import { TbBallFootball } from 'react-icons/tb';

import {
    CodeXml,
    AudioWaveform,
    Clapperboard,
    BookOpen,
    Plane,
} from 'lucide-react';

export const categories = [
    {
        name: 'Cine y series',
        path: '/cine-series',
        icon: Clapperboard,
        colorClass: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400',
    },
    {
        name: 'Fútbol',
        path: '/futbol',
        icon: TbBallFootball,
        colorClass: 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400',
    },
    {
        name: 'Música',
        path: '/musica',
        icon: AudioWaveform,
        colorClass: 'bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-400',
    },
    {
        name: 'Videojuegos',
        path: '/videojuegos',
        icon: SiPlaystation,
        iconSize: 23,
        colorClass: 'bg-blue-100 text-[#003791] dark:bg-[#003791]/25 dark:text-[#6096FF]',
    },
    {
        name: 'Cómics',
        path: '/comics',
        icon: BookOpen,
        colorClass: 'bg-gray-200 text-gray-700 dark:bg-gray-400/15 dark:text-gray-300',
    },
    {
        name: 'Viajes',
        path: '/viajes',
        icon: Plane,
        colorClass: 'bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300',
    },
    {
        name: 'Programación',
        path: '/programacion',
        icon: CodeXml,
        colorClass: 'bg-gray-800 text-gray-100 dark:bg-gray-700/50 dark:text-gray-200',
    },
];