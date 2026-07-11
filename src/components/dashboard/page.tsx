import type React from 'react';
import { HomePage } from './homePage';
import { NotificationPage } from './notificationPage';
import { SettingsPage } from './settingsPage';
import { Button, Flex } from '@radix-ui/themes';
import { ControlBar } from './controlBar';

export interface PageProps {
  url: string;
  update: (value: string) => void;
}

export const Page = function ({ url, update }: PageProps) {
  const setup = { url, update };
  let Content: React.ComponentType<PageProps> = () => <>Page Not avaiable</>;

  switch (url) {
    case '/home':
      Content = HomePage;
      break;
    case '/home/settings':
      Content = SettingsPage;
      break;
    case '/home/notifications':
      Content = NotificationPage;
      break;
  }

  return (
    <Flex direction="column" flexGrow="1" p="16px" pt="24px" gap="40px">
      <ControlBar url={url} update={update} />
      <Flex
        px="12px"
        py="12px"
        gap="20px"
        left="42%"
        bottom="8%"
        className="bg-(--gray-1) absolute bottom-0 z-1 rounded-md">
        <Button variant="soft" onClick={() => update('/home')}>
          home
        </Button>
        <Button variant="soft" onClick={() => update('/home/settings')}>
          settings
        </Button>
        <Button variant="soft" onClick={() => update('/home/notifications')}>
          notifications
        </Button>
      </Flex>
      <Content {...setup} />
    </Flex>
  );
};
