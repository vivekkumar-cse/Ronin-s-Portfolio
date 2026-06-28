import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Wrap = styled.div`
  text-align:center; margin-bottom:64px;
`;
const Eyebrow = styled.span`
  display:inline-block; font-family:'JetBrains Mono', monospace;
  font-size:0.75rem; letter-spacing:4px; text-transform:uppercase;
  color:${p=>p.theme.accent}; margin-bottom:14px;
`;
const Title = styled(motion.h2)`
  font-size:clamp(2rem, 4vw, 3.2rem);
  background:${p=>p.theme.gradient};
  -webkit-background-clip:text; background-clip:text; color:transparent;
  display:inline-block;
`;
const Bar = styled.div`
  margin:18px auto 0; width:80px; height:3px; border-radius:2px;
  background:${p=>p.theme.gradient};
  box-shadow:0 0 14px ${p=>p.theme.primary};
`;
export default function SectionTitle({ eyebrow, title }) {
  return (
    <Wrap>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Title initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}}>
        {title}
      </Title>
      <Bar />
    </Wrap>
  );
}
