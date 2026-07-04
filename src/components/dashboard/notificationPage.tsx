interface NotificationPageProps {
  url: string;
  update: (value: string) => void;
}

export const NotificationPage = function ({ url, update }: NotificationPageProps) {
  return <>Notification page url: {url}</>;
};
