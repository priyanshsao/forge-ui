import { useEffect, useState } from 'react';
import { Loader } from './components/dashboard/loader';
import type { LoaderProps } from './components/dashboard/loader';
import Dashboard from './components/dashboard/dashboard';

const App = function () {
  const [loading, setLoading] = useState(true);
  const [progressValue, setProgressValue] = useState(0);

  useEffect(() => {
    const sleep = function (s: number): Promise<void> {
      return new Promise(resolve => setTimeout(resolve, s * 1000));
    };

    const stopLoading = async function () {
      await sleep(10);
      setLoading(false);
    };

    stopLoading();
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

  return <>{loading ? <Loader {...loaderProps} /> : <Dashboard />}</>;
};

export { App };
