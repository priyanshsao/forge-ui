import { Flex } from '@radix-ui/themes';
import { motion } from 'motion/react';
import { Statusbar } from '../statusbar/statusbar.tsx';
import { Content } from './content';
import { Providers } from '../store/statusbar.ts';

export default function Dashboard() {
  return (
    <>
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.98,
          filter: 'blur(8px)',
        }}
        animate={{
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
        }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}>
        <Flex direction="column" height="100vh" width="100%">
          <Content />
          <Statusbar providers={Providers} />
        </Flex>
      </motion.div>
    </>
  );
}
