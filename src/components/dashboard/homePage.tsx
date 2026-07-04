interface HomePageProps {
  url: string;
  update: (value: string) => void;
}

export const HomePage = function ({ url, update }: HomePageProps) {
  return <>Home page url: {url}</>;
};
