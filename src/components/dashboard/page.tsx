import type React from 'react';
import { HomePage } from './homePage';
import { NotificationPage } from './notificationPage';
import { SettingsPage } from './settingsPage';

interface PageProps {
  url: string;
  update: (value: string) => void;
}

export const Page = function ({ url, update }: PageProps) {
  const setup = { url, update };
  let Content: React.ComponentType<any> = () => <>Page Not avaiable</>;

  switch (url) {
    case '/home':
      Content = HomePage;
      break;
    case '/settings':
      Content = SettingsPage;
      break;
    case '/notifications':
      Content = NotificationPage;
      break;
  }

  return (
    <>
      <button onClick={() => update('/home')}>home</button>
      <button onClick={() => update('/settings')}>settings</button>
      <button onClick={() => update('/notifications')}>notifications</button>
      <Content {...setup} />
    </>
  );
};
