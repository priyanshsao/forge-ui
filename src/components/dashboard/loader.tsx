import { Flex } from '@radix-ui/themes';
import { Box } from '@radix-ui/themes';
import { Progress } from '@radix-ui/themes';
import type { ProgressProps } from '@radix-ui/themes';
import { motion } from 'motion/react';
import type { Dispatch, SetStateAction } from 'react';

interface LoaderProps extends ProgressProps {
  className?: string;
  containerWidth?: string;
  marginTop?: string;
  updateValue?: (value: number) => void;
  updateState: (value: boolean) => void;
}

const Loader = function ({
  size = '2',
  variant = 'classic',
  value,
  color,
  highContrast = false,
  radius = 'medium',
  duration,
  className,
  containerWidth = '300px',
  marginTop = '0px',
  updateValue,
  updateState,
}: LoaderProps) {
  // Todo: need to add tooltip.
  return (
    <Flex direction="column" width="100%" height="100vh" justify="center" align="center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col justify-center items-center -mt-20">
        <img src="./src/assets/logo.png" alt="" className="size-50" />
        <Box width={containerWidth} mt={marginTop} className={className}>
          <Progress
            value={duration ? undefined : value}
            size={size}
            variant={variant}
            color={color}
            highContrast={highContrast}
            radius={radius}
            duration={value ? undefined : duration}
          />
        </Box>
      </motion.div>
    </Flex>
  );
};

export { Loader };
export type { LoaderProps };
