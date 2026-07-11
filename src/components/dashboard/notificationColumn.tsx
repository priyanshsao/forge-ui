import { useState } from 'react';
import { NotificationColumnItem } from './notificationColumnItem';
import { NotificationData } from './notification';
import { Flex, Table } from '@radix-ui/themes';
import { Checkbox } from '@radix-ui/themes';
import { ScrollArea } from '@radix-ui/themes';
import { Text } from '@radix-ui/themes';

export const NotificationColumn = function () {
  // notification active state
  const [active, setActive] = useState([false, false, false, false]);

  return (
    <ScrollArea type="scroll" scrollbars="vertical" style={{ height: 670 }}>
      <Table.Root variant="surface">
        <Table.Header>
          <Table.ColumnHeaderCell>
            <Flex width="fit-content" gap="8px" justify="center" align="center">
              <Checkbox />
              <Text size="1" className="text-(--gray-10)">
                select all
              </Text>
            </Flex>
          </Table.ColumnHeaderCell>
        </Table.Header>
        <Table.Body>
          {NotificationData.map((item, index) => (
            <Table.Row>
              <NotificationColumnItem {...item} active={active[index]} update={setActive} id={index} key={index} />
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </ScrollArea>
  );
};
