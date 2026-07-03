import type { RouteId } from '@/i18n/types';
import type { LucideIcon } from 'lucide-react-native';
import {
  Bell,
  Building2,
  CalendarDays,
  CircleHelp,
  Heart,
  History,
  LayoutGrid,
  MapPin,
  Music,
  Play,
  Settings,
  TableProperties,
  Trophy,
  Users,
  Vote,
} from 'lucide-react-native';

export type AppRoute = {
  id: RouteId;
  href: `/(main)/${string}`;
  icon: LucideIcon;
  /** Gradient accent for feature cards [start, end] */
  gradient?: [string, string];
};

export const DRAWER_ROUTES: AppRoute[] = [
  { id: 'schedules', href: '/(main)/schedules', icon: CalendarDays },
  { id: 'past-matches', href: '/(main)/past-matches', icon: History },
  { id: 'favorite-team', href: '/(main)/favorite-team', icon: Heart },
  { id: 'groups', href: '/(main)/groups', icon: LayoutGrid },
  { id: 'teams', href: '/(main)/teams', icon: Users },
  { id: 'stadiums', href: '/(main)/stadiums', icon: Building2 },
  { id: 'point-table', href: '/(main)/point-table', icon: TableProperties },
  { id: 'history', href: '/(main)/history', icon: Trophy },
  { id: 'players', href: '/(main)/players', icon: Users },
  { id: 'theme-songs', href: '/(main)/theme-songs', icon: Music },
  { id: 'wc-quiz', href: '/(main)/wc-quiz', icon: CircleHelp },
  { id: 'vote-now', href: '/(main)/vote-now', icon: Vote },
];

export const HOME_FEATURE_CARDS: AppRoute[] = [
  {
    id: 'past-matches',
    href: '/(main)/past-matches',
    icon: History,
    gradient: ['#3D1528', '#610B2E'],
  },
  {
    id: 'favorite-team',
    href: '/(main)/favorite-team',
    icon: Heart,
    gradient: ['#4A1830', '#7A1A3A'],
  },
  {
    id: 'groups',
    href: '/(main)/groups',
    icon: LayoutGrid,
    gradient: ['#2A1A35', '#4A2060'],
  },
  {
    id: 'teams',
    href: '/(main)/teams',
    icon: Users,
    gradient: ['#1A2A35', '#2A4A60'],
  },
  {
    id: 'stadiums',
    href: '/(main)/stadiums',
    icon: MapPin,
    gradient: ['#1A3530', '#2A6055'],
  },
  {
    id: 'players',
    href: '/(main)/players',
    icon: Users,
    gradient: ['#35201A', '#603020'],
  },
  {
    id: 'highlights',
    href: '/(main)/highlights',
    icon: Play,
    gradient: ['#351A28', '#602040'],
  },
  {
    id: 'point-table',
    href: '/(main)/point-table',
    icon: TableProperties,
    gradient: ['#1A2835', '#2A4060'],
  },
  {
    id: 'history',
    href: '/(main)/history',
    icon: Trophy,
    gradient: ['#352A1A', '#605020'],
  },
  {
    id: 'theme-songs',
    href: '/(main)/theme-songs',
    icon: Music,
    gradient: ['#281A35', '#402060'],
  },
  {
    id: 'wc-quiz',
    href: '/(main)/wc-quiz',
    icon: CircleHelp,
    gradient: ['#1A3528', '#2A6040'],
  },
  {
    id: 'vote-now',
    href: '/(main)/vote-now',
    icon: Vote,
    gradient: ['#351A20', '#602030'],
  },
];

export const TAB_ROUTE_IDS = ['home', 'matches', 'groups', 'teams', 'more'] as const;

export const MORE_PAGE_ROUTES: AppRoute[] = [
  ...DRAWER_ROUTES,
  { id: 'highlights', href: '/(main)/highlights', icon: Play },
  { id: 'notifications', href: '/(main)/notifications', icon: Bell },
  { id: 'settings', href: '/(main)/settings', icon: Settings },
];
