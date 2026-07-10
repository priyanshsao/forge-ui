import { Flex } from '@radix-ui/themes';
import { NotificationColumn } from './notificationColumn';

export const NotificationPage = function () {
  const data = [
    {
      title: 'Loresm ipsulen sefru eoarhuo egesb oewfuo wefu wesfuh',
      type: 'success' as const,
      description:
        'Figma is the leading collaborative design platform for building meaningful products. Design, prototype, and build products faster—while gathering feedback ... 1',
      date: '01 May 2026',
      time: 17,
    },
    {
      type: 'success' as const,
      title: 'Congrats you are authenticated',
      description:
        'Figma is the leading collaborative design platform for building meaningful products. Design, prototype, and build products faster—while gathering feedback ... 1',
      date: '01 May 2026',
      time: 17,
    },
    {
      type: 'error' as const,
      title: 'Congrats you are authenticated',
      description: 'congratulations you are authenticated successfully, now you can use the premium features.',
      date: '01 May 2026',
      time: 17,
    },
    {
      type: 'warning' as const,
      title: 'Loresm ipsulen sefru eoarhuo egesb oewfuo wefu wesfuh ',
      description:
        'Figma is the leading collaborative design platform for building meaningful products. Design, prototype, and build products faster—while gathering feedback ... 1',
      date: '01 May 2026',
      time: 17,
    },
  ];

  return (
    <Flex direction="column" width="100%" height="100%" gap="12px">
      <NotificationColumn items={data} />
      {/* <NotificationController /> */}
    </Flex>
  );
};
