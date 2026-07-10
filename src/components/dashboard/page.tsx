import type React from 'react';
import { HomePage } from './homePage';
import { NotificationPage } from './notificationPage';
import { SettingsPage } from './settingsPage';
import { Flex } from '@radix-ui/themes';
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
      <Flex className="absolute bottom-0 z-1">
        <button onClick={() => update('/home')}>home</button>
        <button onClick={() => update('/home/settings')}>settings</button>
        <button onClick={() => update('/home/notifications')}>notifications</button>
      </Flex>
      <Content {...setup} />
    </Flex>
  );
};
