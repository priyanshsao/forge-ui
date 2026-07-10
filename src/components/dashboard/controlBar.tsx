import { Button, Flex, Text } from '@radix-ui/themes';
import type { PageProps } from './page';
import { GoChevronLeft, GoGear } from 'react-icons/go';

export const ControlBar = function ({ url, update }: PageProps) {
  const separationIndex = url.lastIndexOf('/');
  const prevUrl = url.slice(0, separationIndex);
  const currentPage = url.slice(separationIndex);

  return (
    <Flex width="100%" height="48" gap="4" pr="16px">
      <Button variant="ghost">
        <GoChevronLeft size="28px" className="text-(--gray-12)" onClick={() => update(prevUrl)} />
      </Button>
      <Flex width="100%" height="100%" align="center">
        <Text className="text-(--gray-10) hover:text-(--gray-11)" onClick={() => update(prevUrl)}>
          {prevUrl}
        </Text>
        <Text className="text-(--gray-12)">{currentPage}</Text>
      </Flex>
      <Button variant="ghost">
        <GoGear size="28px" className="text-(--gray-12)" />
      </Button>
    </Flex>
  );
};
