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
  // Bears — from bristolbearsrugby.com match-centre (visible range: Dec 26 – Mar 27;
  // April onward hidden behind a "Load more" and needs adding later).
  { date: '2026-12-12', team: 'Bears', vs: 'Munster',        time: '20:00' },
  { date: '2026-12-20', team: 'Bears', vs: 'Harlequins',     time: '15:00' },
  { date: '2026-12-26', team: 'Bears', vs: 'Newcastle',      time: '15:05' },
  { date: '2027-01-16', team: 'Bears', vs: 'Bordeaux-Begles', time: '15:15' },
  { date: '2027-01-30', team: 'Bears', vs: 'Sale',           time: '15:00' },
  { date: '2027-02-19', team: 'Bears', vs: 'Exeter',         time: '19:45' },
  { date: '2027-03-20', team: 'Bears', vs: 'Sale',           time: '15:00' },

  // Devils — Dec 26 from eliteleague.co.uk; Jan 27 onward from cardiffdevils.com/fixtures (Home filter).
  { date: '2026-12-05', team: 'Devils', vs: 'Blaze',    time: '19:00' },
  { date: '2026-12-18', team: 'Devils', vs: 'Steelers', time: '19:00' },
  { date: '2026-12-23', team: 'Devils', vs: 'Stars',    time: '18:00' },
  { date: '2026-12-27', team: 'Devils', vs: 'Blaze',    time: '17:00' },
  { date: '2027-01-01', team: 'Devils', vs: 'Flames',   time: '16:00' },
  { date: '2027-01-09', team: 'Devils', vs: 'Panthers', time: '19:00' },
  { date: '2027-01-23', team: 'Devils', vs: 'Clan',     time: '19:00' },
  { date: '2027-01-30', team: 'Devils', vs: 'Flames',   time: '19:00' },
  { date: '2027-01-31', team: 'Devils', vs: 'Giants',   time: '17:00' },
  { date: '2027-02-03', team: 'Devils', vs: 'Steelers (Cup)', time: '19:00' },
  { date: '2027-02-06', team: 'Devils', vs: 'Steelers', time: '19:00' },
  { date: '2027-02-13', team: 'Devils', vs: 'Flyers',   time: '19:00' },
  { date: '2027-02-21', team: 'Devils', vs: 'Storm',    time: '17:00' },
  { date: '2027-03-06', team: 'Devils', vs: 'Steelers', time: '19:00' },
  { date: '2027-03-12', team: 'Devils', vs: 'Flyers',   time: '19:00' },
  { date: '2027-03-26', team: 'Devils', vs: 'Blaze',    time: '19:00' },
  { date: '2027-04-03', team: 'Devils', vs: 'Panthers', time: '19:00' },

  // Pitbulls — 2026-27 NIHL home fixtures.
  { date: '2026-12-05', team: 'Pitbulls', vs: 'Hull Seahawks',          time: '19:00' },
  { date: '2026-12-13', team: 'Pitbulls', vs: 'Milton Keynes Lightning', time: '17:00' },
  { date: '2026-12-19', team: 'Pitbulls', vs: 'Basingstoke Bison',      time: '19:00' },
  { date: '2026-12-27', team: 'Pitbulls', vs: 'Romford Raiders',        time: '17:00' },
  { date: '2027-01-01', team: 'Pitbulls', vs: 'Swindon Wildcats',       time: '19:30' },
  { date: '2027-01-09', team: 'Pitbulls', vs: 'Sheffield Steeldogs',    time: '19:00' },
  { date: '2027-01-16', team: 'Pitbulls', vs: 'Peterborough Phantoms',  time: '19:00' },
  { date: '2027-01-24', team: 'Pitbulls', vs: 'Solway IHC',             time: '17:00' },
  { date: '2027-01-30', team: 'Pitbulls', vs: 'Hull Seahawks',          time: '19:00' },
  { date: '2027-02-06', team: 'Pitbulls', vs: 'Telford Tigers',         time: '19:00' },
  { date: '2027-02-13', team: 'Pitbulls', vs: 'Peterborough Phantoms',  time: '19:00' },
  { date: '2027-02-18', team: 'Pitbulls', vs: 'Swindon Wildcats',       time: '19:30' },
  { date: '2027-02-20', team: 'Pitbulls', vs: 'Romford Raiders',        time: '19:00' },
  { date: '2027-02-27', team: 'Pitbulls', vs: 'Solway IHC',             time: '19:00' },
  { date: '2027-03-07', team: 'Pitbulls', vs: 'Basingstoke Bison',      time: '17:00' },
  { date: '2027-03-13', team: 'Pitbulls', vs: 'Leeds Knights',          time: '19:00' },
  { date: '2027-03-20', team: 'Pitbulls', vs: 'Milton Keynes Lightning', time: '19:00' },

  // Wales 6N — all 2027 Championship games; away ones carry a trailing "A".
  { date: '2027-02-06', team: 'Wales6N', vs: 'France A',   time: '16:40' },
  { date: '2027-02-13', team: 'Wales6N', vs: 'Scotland A', time: '16:40' },
  { date: '2027-02-20', team: 'Wales6N', vs: 'Ireland',    time: '14:10' },
  { date: '2027-03-06', team: 'Wales6N', vs: 'England',    time: '16:40' },
  { date: '2027-03-13', team: 'Wales6N', vs: 'Italy A',    time: '14:10' },
];
