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
  const [selectAll, setSelectAll] = useState(false);

  return (
    <Table.Root variant="surface">
      <Table.Header>
        <Table.ColumnHeaderCell>
          <Flex width="fit-content" gap="8px" justify="center" align="center">
            <Checkbox
              variant="surface"
              color="indigo"
              size="3"
              defaultChecked={selectAll}
              onClick={() => setSelectAll(!selectAll)}
            />
            <Text size="1" className="text-(--gray-10)">
              select all
            </Text>
          </Flex>
        </Table.ColumnHeaderCell>
      </Table.Header>
      <Table.Body>
        {NotificationData.map((item, index) => (
          <Table.Row>
            <NotificationColumnItem
              {...item}
              active={active[index]}
              update={setActive}
              selected={selectAll}
              id={index}
              key={index}
            />
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};
