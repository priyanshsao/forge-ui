import { Flex } from '@radix-ui/themes';
import { NavigationMenu } from './navigationMenu';
import { Page } from './page';
import { useState } from 'react';

export const Content = function () {
  const [url, setUrl] = useState('/home');

  return (
    <>
      <Flex flexGrow="1" className="bg-(--gray-1)">
        <NavigationMenu />
        <Page url={url} update={setUrl} />
      </Flex>
    </>
  );
};
