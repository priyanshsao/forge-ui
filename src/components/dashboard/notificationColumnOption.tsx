import { Flex } from '@radix-ui/themes';
import { NotificationColumnOptionItem } from './notificationColumnOptionItem';

// Todo: need to declare state and pass to items.
export const NotificationColumnOption = function () {
  return (
    <Flex height="fit-content" p="4px" gap="16px" className="bg-(--gray-1) rounded-1">
      <NotificationColumnOptionItem type="checked" />
      <NotificationColumnOptionItem type="bookmark" />
      <NotificationColumnOptionItem type="delete" />
    </Flex>
  );
};
