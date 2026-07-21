import { IconButton } from '@radix-ui/themes';
import { Flex } from '@radix-ui/themes';
import { Text } from '@radix-ui/themes';
import { Tooltip } from '@radix-ui/themes';
import type { PageProps } from './page';
import { GoGear } from 'react-icons/go';

export const ControlBar = function ({ url, update }: PageProps) {
  const separationIndex = url.lastIndexOf('/');
  const prevUrl = url.slice(0, separationIndex);
  const currentPage = url.slice(separationIndex);

  return (
    <Flex width="100%" height="48" gap="4" pr="16px">
      <Flex width="100%" height="100%" align="center">
        <Text className="text-(--gray-10) hover:text-(--gray-11)" onClick={() => update(prevUrl)}>
          {prevUrl}
        </Text>
        <Text className="text-(--gray-11)">{currentPage}</Text>
      </Flex>
      <Tooltip content="settings">
        <IconButton size="3" variant="soft" color="indigo" highContrast radius="full">
          <GoGear size="28px" />
        </IconButton>
      </Tooltip>
    </Flex>
  );
};
