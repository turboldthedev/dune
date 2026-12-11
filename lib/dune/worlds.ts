import type { World } from './types';

export const worlds: World[] = [
  { id: 'arrakis', name: 'Arrakis', alias: 'Dune', x: 50, y: 52, r: 11, colors: ['#f0c27a', '#b8762e', '#4a2c12'], rule: 'Imperial fief', about: 'Desert planet, home of the sandworms and the only natural source of melange. Whoever holds it holds the universe’s supply line.' },
  { id: 'caladan', name: 'Caladan', alias: 'Atreides home', x: 18, y: 30, r: 6.5, colors: ['#9ed3d0', '#2f6f7a', '#0d2a33'], rule: 'House Atreides', about: 'Ocean world of rain, cliffs and bullfights. Paul’s childhood, left behind in the first act.' },
  { id: 'giedi-prime', name: 'Giedi Prime', alias: 'Harkonnen home', x: 82, y: 26, r: 6.5, colors: ['#d8d8d0', '#5a5a55', '#111110'], rule: 'House Harkonnen', about: 'Industrial homeworld lit by a black sun that drains colour from everything below it.' },
  { id: 'kaitain', name: 'Kaitain', alias: 'Imperial capital', x: 80, y: 78, r: 6, colors: ['#ffd98a', '#c8892e', '#5a2a10'], rule: 'House Corrino', about: 'Seat of the Golden Lion Throne. Gardens, ceremony and the Emperor’s court.' },
  { id: 'salusa-secundus', name: 'Salusa Secundus', alias: 'Prison planet', x: 92, y: 52, r: 4.5, colors: ['#c7a090', '#6e3b2c', '#200e09'], rule: 'House Corrino', about: 'Blasted former capital, now the imperial prison. Its cruelty forges the Sardaukar.' },
  { id: 'wallach-ix', name: 'Wallach IX', alias: 'Mother School', x: 22, y: 76, r: 5, colors: ['#d9cdea', '#6f5f94', '#1e1630'], rule: 'Bene Gesserit', about: 'Home of the Mother School, where Sisters learn the Voice and Reverend Mothers are made.' },
  { id: 'ix', name: 'Ix', alias: 'Machine world', x: 8, y: 54, r: 4.5, colors: ['#b9d2e0', '#3e6680', '#0e1d27'], rule: 'House Vernius', about: 'Technocrats who build right up to the line the Butlerian Jihad drew, and sometimes past it.' },
  { id: 'tleilax', name: 'Tleilax', alias: 'Bene Tleilax', x: 50, y: 92, r: 4.5, colors: ['#c9d6a8', '#5d6b34', '#1a1f0c'], rule: 'Bene Tleilax', about: 'Secretive gene-crafters: gholas grown from the dead, and Face Dancers who can wear any face.' },
  { id: 'junction', name: 'Junction', alias: 'Guild HQ', x: 50, y: 12, r: 5, colors: ['#a8e0d8', '#2f8077', '#0b2421'], rule: 'Spacing Guild', about: 'Headquarters of the Spacing Guild and a training ground for navigators.' }
];
