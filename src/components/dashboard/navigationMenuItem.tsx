import type React from 'react';
import type { SetStateAction } from 'react';
import { Flex } from '@radix-ui/themes';
import { Tooltip } from '@radix-ui/themes';
import { Text } from '@radix-ui/themes';
import type { Dispatch } from 'react';

interface props {
  icon: any;
  tooltip: React.ReactNode;
  title: string;
  navState: boolean;
  active?: boolean;
  stateId: number;
  update: Dispatch<SetStateAction<boolean[]>>;
}

export const NavigationMenuItem = function ({
  icon: Icon,
  tooltip,
  title,
  navState,
  active = false,
  update,
  stateId,
}: props) {
  let className: string = 'border-l-6 text-() select-none ';
  let tooltipClass: string = '';

  if (active) {
    className += 'bg-(--gray-6) border-l-(--accent-10) ';
  } else {
    className += 'hover:bg-(--gray-5) border-transparent text-(--gray-12)/60 hover:text-(--gray-12) ';
  }

  if (navState) {
    tooltipClass = 'invisible';
  }

  return (
    <Tooltip content={tooltip} side="right" className={tooltipClass}>
      <Flex
        width="100%"
        height="fit-content"
        mt="8px"
        px="24px"
        py="16px"
        justify="center"
        align="center"
        className={className}
        onClick={() => update(prev => prev.map((_, index) => index === stateId))}>
        <Icon size="32px" />
        {navState && (
          <Flex flexGrow="1" mx="6">
            <Text size="5" className="whitespace-nowrap">
              {title}
            </Text>
          </Flex>
        )}
      </Flex>
    </Tooltip>
  );
};
