import { Box } from '@radix-ui/themes';

interface props {
  state: boolean;
  update: (value: boolean) => void;
}

// Todo: need to add resize scale feature.
export const NavigationResize = function ({ state, update }: props) {
  return (
    <Box
      width="2px"
      height="100%"
      position="absolute"
      right="0"
      className="bg-(--gray-6) hover:bg-(--gray-12) hover:cursor-col-resize"
      onClick={() => update(!state)}></Box>
  );
};
