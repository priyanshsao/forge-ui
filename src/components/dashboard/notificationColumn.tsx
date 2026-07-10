import { NotificationColumnItem, type props } from './notificationColumnItem';

interface NotificationColumnProps {
  items: props[];
}

export const NotificationColumn = function ({ items }: NotificationColumnProps) {
  return items.map((item, index) => <NotificationColumnItem {...item} key={index} />);
};
