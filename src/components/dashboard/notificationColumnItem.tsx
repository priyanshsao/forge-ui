import { Box, Flex, Text } from '@radix-ui/themes';
import { useState } from 'react';
import { GoAlert, GoAlertFill, GoCheckCircle, GoCheckCircleFill, GoInfo } from 'react-icons/go';
import { NotificationColumnOption } from './notificationColumnOption';

type variant = 'success' | 'error' | 'warning' | 'info';

export interface props {
  type: variant;
  active?: boolean;
  title: string;
  description: string;
  date: string;
  time: number;
}

export const NotificationColumnItem = function ({ type, active = false, title, description, date, time }: props) {
  const [hover, setHover] = useState(false);

  let containerClass = 'hover:bg-(--accent-2) border-l-4 border-transparent ';
  let Icon = GoAlert;

  if (type === 'success') {
    Icon = GoCheckCircle;
    containerClass += 'text-(--green-10)/90 ';
  } else if (type == 'error') {
    containerClass += 'text-(--red-10)/90 ';
  } else if (type == 'warning') {
    containerClass += 'text-(--yellow-10)/90 ';
  } else if (type == 'info') {
    Icon = GoInfo;
    containerClass += 'text-(--blue-9) ';
  }

  active ? (containerClass += 'border-l-(--accent-9) ') : null;

  return (
    <Flex
      minWidth="fit-content"
      p="12px"
      gap="24px"
      className={containerClass}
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
      {hover ? (
        <NotificationColumnOption />
      ) : (
        <Box height="30px">
          <Text size="2" className="text-(--gray-10) whitespace-nowrap">
            {time} hours ago
          </Text>
        </Box>
      )}
    </Flex>
  );
};
