interface SettingsPageProps {
  url: string;
  update: (value: string) => void;
}

export const SettingsPage = function ({ url, update }: SettingsPageProps) {
  return <>Settings page url: {url}</>;
};
