import { GoBellFill, GoCheckCircleFill, GoInfo, GoQuestion } from 'react-icons/go';
import { GoBookmarkFill } from 'react-icons/go';

const StatusbarDataLeft = [
  {
    icon: GoBookmarkFill,
    description: 'Bookmarks (3)',
    ariaLabel: 'Check Bookmarks',
  },
  {
    icon: GoCheckCircleFill,
    title: 'Project X',
    description: 'Project X',
    active: true,
  },
  {
    icon: GoBookmarkFill,
    title: 'Project Y',
    description: 'Project Y',
    loading: true,
    disabled: true,
  },
];

const StatusbarDataRight = [
  {
    icon: GoBellFill,
    description: '2 unread notifications',
    ariaLabel: 'Check notifications',
    active: true,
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

export { StatusbarDataLeft, StatusbarDataRight };
