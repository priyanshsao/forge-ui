import { useEffect, useState } from 'react';
import { Loader } from './components/dashboard/loader';
import type { LoaderProps } from './components/dashboard/loader';
import Dashboard from './components/dashboard/dashboard';

const sleep = function (s: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, s * 1000));
};

const stopLoading = async function (update: (value: boolean) => void) {
  await sleep(1);
  update(false);
};

const App = function () {
  // Loading state
  const [loading, setLoading] = useState(true);
  // Loader Progress state
  const [progressValue, setProgressValue] = useState(0);

  useEffect(() => {
    stopLoading(setLoading);
  }, []);

  const loaderProps: LoaderProps = {
    size: '3',
    variant: 'surface',
    color: 'gray',
    duration: '2s',
    containerWidth: '300px',
    marginTop: '4px',
    updateValue: setProgressValue,
    updateState: setLoading,
  };

  if (loading) return <Loader {...loaderProps} />;
  else return <Dashboard />;
};

export { App };
