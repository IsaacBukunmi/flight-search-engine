import { atomWithStorage } from 'jotai/utils';

export const flightsAtom = atomWithStorage<any[]>('saved_flights', []);