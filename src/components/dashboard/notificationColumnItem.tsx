import { Box, Flex, Text } from '@radix-ui/themes';
import { useState, type Dispatch, type SetStateAction } from 'react';
import { GoAlert, GoCheckCircle, GoInfo } from 'react-icons/go';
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
}

export const NotificationColumnItem = function ({ type, active = false, id, title, description, update, time }: props) {
  const [hover, setHover] = useState(false);

  let containerClass = 'hover:bg-(--gray-3) border-2 border-(--gray-5) ';
  let Icon = GoAlert;

  if (type === 'success') {
    Icon = GoCheckCircle;
    containerClass += 'text-(--green-10)/90 ';
    active && (containerClass += 'border-l-(--green-9) ');
  } else if (type == 'error') {
    containerClass += 'text-(--red-10)/90 ';
    active && (containerClass += 'border-l-(--red-9) ');
  } else if (type == 'warning') {
    containerClass += 'text-(--yellow-10)/90 ';
    active && (containerClass += 'border-l-(--yellow-9) ');
  } else if (type == 'info') {
    Icon = GoInfo;
    containerClass += 'text-(--blue-9) ';
    active && (containerClass += 'border-l-(--blue-9) ');
  }

  return (
    <Flex
      minWidth="fit-content"
      p="12px"
      gap="24px"
      className={containerClass}
      onClick={() => update(prev => prev.map((_, i) => i === id))}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}>
      <Icon size="25px" />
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
