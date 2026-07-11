import { Flex } from '@radix-ui/themes';
import { NotificationColumn } from './notificationColumn';

export const NotificationPage = function () {
  return (
    <Flex direction="column" width="100%" height="100%" gap="12px">
      <NotificationColumn />
      {/* <NotificationController /> */}
    </Flex>
  );
};
