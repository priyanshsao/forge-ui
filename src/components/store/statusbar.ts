import { GoAlertFill, GoBellFill, GoBlocked, GoCheckCircleFill, GoInfo, GoQuestion } from 'react-icons/go';
import { GoBookmarkFill } from 'react-icons/go';

// Todo: shift this to it's own package
export interface Provider {
  Name: string;
  Icon: any;
  Version: string;
  Address: string;
  LocalPath: string;
  State: ProviderState;
}

type ProviderState = 'connecting' | 'active' | 'inactive';

// Todo: this should be dynamic from provider context, we don't have that context so
// for now this will do the work
export const Providers: Provider[] = [
  {
    Name: 'Load balancer',
    Icon: GoCheckCircleFill,
    State: 'active',
    Version: 'v0.0.1',
    LocalPath: '/projectx',
    Address: 'localhost:8080',
  },
  {
    Name: 'Container engine',
    Icon: GoBlocked,
    State: 'inactive',
    Version: 'v0.0.1',
    LocalPath: '/projecty',
    Address: 'localhost:8180',
  },
];

export const StatusbarData = [
  {
    icon: GoBellFill,
    description: '2 unread notifications',
    ariaLabel: 'Check notifications',
    active: true,
  },
  {
    icon: GoBookmarkFill,
    description: 'Bookmarks (3)',
    ariaLabel: 'Check Bookmarks',
  },
  {
    icon: GoQuestion,
    description: 'Help',
    ariaLabel: 'Need Help',
  },
  {
    icon: GoInfo,
    description: 'Info',
    ariaLabel: 'Program Info',
  },
];
