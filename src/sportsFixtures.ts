// Home-game fixture lists for teams the family follows.
// Toggles on the calendar show these as Interest events.
//
// Fixture sources (update yearly):
//   Bears:    https://www.bristolbearsrugby.com/fixtures
//   Devils:   https://www.cardiffdevils.com/schedule
//   Pitbulls: https://www.bristolpitbulls.co.uk/fixtures-tickets
//   Wales6N:  https://www.sixnationsrugby.com/en/wales/fixtures (home matches only)
//
// These are placeholders — replace with real dates then redeploy.

export type SportTeam = 'Bears' | 'Devils' | 'Pitbulls' | 'Wales6N';

export const SPORT_TEAMS: SportTeam[] = ['Bears', 'Devils', 'Pitbulls', 'Wales6N'];

export const SPORT_LABELS: Record<SportTeam, string> = {
  Bears:    'Bristol Bears',
  Devils:   'Cardiff Devils',
  Pitbulls: 'Bristol Pitbulls',
  Wales6N:  'Wales 6N',
};

export const SPORT_SHORT: Record<SportTeam, string> = {
  Bears:    'Bears',
  Devils:   'Devils',
  Pitbulls: 'Pits',
  Wales6N:  'Wales',
};

export interface SportFixture {
  date: string; // YYYY-MM-DD
  team: SportTeam;
  vs: string;
  time?: string;
}

export const SPORT_FIXTURES: SportFixture[] = [
  // Example shape — delete and replace with real fixtures.
  // { date: '2027-02-07', team: 'Wales6N', vs: 'Ireland', time: '14:15' },
];
