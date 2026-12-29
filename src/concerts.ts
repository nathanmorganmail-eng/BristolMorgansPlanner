import type { Event } from './types';

// Hardcoded one-off events always shown on the main planner.
export const CONCERTS: Event[] = [
  { id: 'concert-muse-cardiff-2027-09-03',    date: '2027-09-03', title: 'Muse',    category: 'Interest', location: 'Cardiff' },
  { id: 'concert-chicago-bristol-2027-09-03', date: '2027-09-03', title: 'Chicago', category: 'Interest', location: 'Bristol' },
];
