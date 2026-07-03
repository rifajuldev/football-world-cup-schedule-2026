export type RouteId =
  | 'schedules'
  | 'past-matches'
  | 'favorite-team'
  | 'groups'
  | 'teams'
  | 'stadiums'
  | 'point-table'
  | 'history'
  | 'players'
  | 'theme-songs'
  | 'wc-quiz'
  | 'vote-now'
  | 'highlights'
  | 'notifications'
  | 'settings';

export type TabId = 'home' | 'matches' | 'groups' | 'teams' | 'more';

export type Translations = {
  app: {
    name: string;
    shortName: string;
  };
  splash: {
    title: string;
    subtitle: string;
    brand: string;
  };
  drawer: {
    language: string;
    notifications: string;
    rateUs: string;
    shareApp: string;
    reportBug: string;
    feedbackSuggestions: string;
    settings: string;
    logout: string;
    closeMenu: string;
  };
  routes: Record<RouteId, string>;
  tabs: Record<TabId, string>;
  home: {
    matchSchedule: string;
    todaysMatches: string;
    noMatchToday: string;
    worldCupStartsIn: string;
    countdown: {
      days: string;
      hrs: string;
      min: string;
      sec: string;
    };
  };
  common: {
    comingSoon: string;
  };
  share: {
    message: string;
  };
  screens: Partial<Record<RouteId | 'matches', string>>;
};
