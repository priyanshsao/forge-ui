import { Box, Checkbox } from '@radix-ui/themes';
import { Flex } from '@radix-ui/themes';
import { Text } from '@radix-ui/themes';
import { useState, type Dispatch, type SetStateAction } from 'react';
import { GoAlert } from 'react-icons/go';
import { GoCheckCircle } from 'react-icons/go';
import { GoInfo } from 'react-icons/go';
import { NotificationColumnOption } from './notificationColumnOption';

type variant = 'success' | 'error' | 'warning' | 'info';

export interface props {
  type: variant;
  id?: number;
  active: boolean;
  title: string;
  description: string;
  update: Dispatch<SetStateAction<boolean[]>>;
  time: number;
  selected: boolean;
}

export const NotificationColumnItem = function ({
  type,
  active = false,
  id,
  title,
  description,
  update,
  time,
  selected,
}: props) {
  // hover state
  const [hover, setHover] = useState(false);

  let containerClass = 'hover:bg-(--gray-3) border border-(--gray-5) ';
  let iconClass = '';
  let Icon = GoAlert;

  if (type === 'success') {
    Icon = GoCheckCircle;
    iconClass += 'text-(--green-10)/90 ';
  } else if (type == 'error') {
    iconClass += 'text-(--red-10)/90 ';
  } else if (type == 'warning') {
    iconClass += 'text-(--yellow-10)/90 ';
  } else if (type == 'info') {
    Icon = GoInfo;
    iconClass += 'text-(--blue-9) ';
  }

  active && (containerClass += 'border-l-(--blue-8) ');

  return (
    <Flex
      minWidth="fit-content"
      width="100%"
      p="12px"
      gap="24px"
      className={containerClass}
      onClick={() => update(prev => prev.map((_, i) => i === id))}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}>
      {selected && <Checkbox size="3" color="indigo" defaultChecked={selected} disabled />}
      <Icon size="25px" className={iconClass} />
      <Flex flexGrow="1" direction="column">
        <Text size="5" className="text-(--gray-12)">
          {title}
        </Text>
        <Text size="3" className="text-(--gray-11)" mt="16px">
          {description}
        </Text>
      </Flex>
      <Flex width="fit-content" justify="end" minWidth="145px" height="fit-content">
        {active ? (
          <NotificationColumnOption />
        ) : hover ? (
          <NotificationColumnOption />
        ) : (
          <Box height="30px">
            <Text size="2" className="text-(--gray-10) whitespace-nowrap">
              {time} hours ago
            </Text>
          </Box>
        )}
      </Flex>
    </Flex>
  );
};
