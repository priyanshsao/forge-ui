import type React from 'react';
import clsx from 'clsx';
import { Spinner, Text } from '@radix-ui/themes';
import { Flex } from '@radix-ui/themes';
import { Tooltip } from '@radix-ui/themes';

interface props {
  title?: string;
  description: React.ReactNode;
  ariaLabel?: string;
  icon: React.ComponentType<{ size: string }>;
  active?: boolean;
  loading?: boolean;
  disabled?: boolean;
  onClick: () => void;
}

export const StatusbarItem = function ({
  title = '',
  description,
  ariaLabel,
  icon: Icon,
  active,
  loading = false,
  disabled = false,
  onClick,
}: props) {
  const Class = clsx(
    'text-(--gray-11)',
    !(loading || disabled || active) && 'hover:bg-(--gray-a7) hover:text-(--gray-12)',
    active && 'bg-(--indigo-9) text-white',
    disabled && 'bg-gray-600 cursor-not-allowed',
  );

  // biome-ignore format: easy to understand this way
  return (
    <button 
      aria-label={!title && ariaLabel || undefined } 
      disabled={loading || disabled}  
      className={Class}
      onClick={onClick}>
      <Tooltip 
        content={ title && ((active && 'Running') || (loading && 'Loading') || (disabled && 'Inactive')) || description }>
          <Flex width="fit-content" height="100%" px="12px" align="center" gap="8px">
            { loading && <Spinner size='3' data-testid='spinner'/> }
            { !loading && <Icon size='24px' aria-hidden='true'/> }
            { title && <Text size='4' weight='medium' className='whitespace-nowrap'>{ title }</Text> }
          </Flex>
      </Tooltip>
    </button>
  );
};
