import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import styled from 'styled-components';

const Bar = styled(motion.div)`
  position:fixed; top:0; left:0; right:0; height:3px; transform-origin:0%;
  background:${p=>p.theme.gradient};
  z-index:1000; box-shadow:0 0 12px ${p=>p.theme.primary};
`;
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  return <Bar style={{ scaleX: x }} />;
}
