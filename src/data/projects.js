import annealing from '../apps/annealing.js';

export const projects = [
    {
        id: 'watchnet',
        label: 'WATCHNET',
        icon: '<path fill-rule="evenodd" d="M2 2H6V1H11V2H15V10H13V13H11V15H10V16H7V15H6V13H4V10H2ZM4 4V10H6V12H8V14H9V12H11V10H13V4H10V3H7V4Z"/>',
        title: 'Willshir WatchNet',
        summary: 'Mobile application / Flutter & Firebase',
        description: 'A security intelligence mobile application with interactive maps, incident reporting, alerts and subscriptions.',
        technologies: 'Flutter, Firebase, Android, iOS'
    },
    {
        id: 'ndos',
        label: 'ND.OS',
        icon: '<path fill-rule="evenodd" d="M0 2H17V13H0ZM2 4V11H15V4Z"/><path d="M7 13H10V15H14V16H3V15H7Z"/>',
        title: 'ND.OS Portfolio',
        summary: 'Interactive web workstation',
        description: 'A personal portfolio presented as a pixel-inspired desktop with animated icons, movable windows and a command interface.',
        technologies: 'HTML, CSS, JavaScript'
    },
    {
        title: 'Simulated Annealing',
        summary: 'Honours Research / Combinatorial Optimisation',
        description: 'An interactive demonstration of simulated annealing combined with a knapsack model to solve the two-period travelling salesman problem, featuring real-time route optimisation and 3D convergence visualisations.',
        technologies: 'JavaScript, Canvas API, Simulated Annealing, 2-opt, Knapsack',
        app: annealing
    }
];