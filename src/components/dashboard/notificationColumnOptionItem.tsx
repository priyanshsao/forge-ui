import { Flex } from '@radix-ui/themes';
import { Tooltip } from '@radix-ui/themes';
import { BiCheckDouble } from 'react-icons/bi';
import { GoBookmark } from 'react-icons/go';
import { GoTrash } from 'react-icons/go';

type variant = 'delete' | 'bookmark' | 'checked';

interface props {
  type: variant;

  // Future: for any functionality
  // until then keep this optional.
  state?: boolean;
  update?: unknown;
}

const variantMap = {
  delete: {
    icon: GoTrash,
    tooltip: 'delete item',
  },
  bookmark: {
    icon: GoBookmark,
    tooltip: 'save item',
  },
  checked: {
    icon: BiCheckDouble,
    tooltip: 'mark as readed',
  },
};

export const NotificationColumnOptionItem = function ({ type }: props) {
  let containerClass = 'rounded-sm border transition-all ';
  const Icon = variantMap[type].icon;
  const tooltip = variantMap[type].tooltip;

  if (type === 'delete') {
    containerClass += 'bg-(--red-3) hover:bg-(--red-6) border-(--red-6) text-(--red-9) ';
  } else if (type == 'bookmark') {
    containerClass += 'bg-(--blue-3) hover:bg-(--blue-6) border-(--blue-6) text-(--blue-9) ';
  } else {
    containerClass += 'bg-(--accent-3) hover:bg-(--accent-6) border-(--accent-6) text-(--accent-9) ';
  }

  return (
    <Flex width="35px" height="35px" justify="center" align="center" className={containerClass}>
      <Tooltip content={tooltip} side="top">
        <Icon size="25px" />
      </Tooltip>
    </Flex>
  );
};
