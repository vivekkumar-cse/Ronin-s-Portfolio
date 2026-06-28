import React, { Suspense } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';
import HeroScene from '../three/HeroScene.jsx';
import { NeonButton, GhostButton } from '../common/Buttons.jsx';
import useTypewriter from '../../hooks/useTypewriter.js';

const Section = styled.section`
  min-height:100vh; display:grid;
  grid-template-columns:1.1fr 1fr; gap:40px; align-items:center;
  padding-top:140px;
  @media (max-width:980px){ grid-template-columns:1fr; padding-top:110px; }
`;
const Left = styled.div``;
const Tag = styled(motion.div)`
  display:inline-flex; gap:10px; align-items:center;
  padding:8px 16px; border-radius:999px;
  background:${p=>p.theme.surface}; border:1px solid ${p=>p.theme.surfaceBorder};
  font-family:'JetBrains Mono', monospace; font-size:0.78rem; letter-spacing:1.5px;
  color:${p=>p.theme.accent}; margin-bottom:24px;
  &::before { content:''; width:8px; height:8px; border-radius:50%; background:${p=>p.theme.success};
    box-shadow:0 0 10px ${p=>p.theme.success}; }
`;
const Name = styled(motion.h1)`
  font-size:clamp(2.6rem, 6vw, 5.2rem); margin-bottom:14px; font-weight:900;
  span { background:${p=>p.theme.gradient}; -webkit-background-clip:text; background-clip:text; color:transparent; }
`;
const Type = styled.h2`
  font-family:'JetBrains Mono', monospace; font-weight:500;
  font-size:clamp(1rem, 2vw, 1.4rem);
  color:${p=>p.theme.textMuted}; margin-bottom:22px; min-height:2em;
  span { color:${p=>p.theme.primary}; }
  &::after { content:'▌'; color:${p=>p.theme.accent}; margin-left:2px; animation:blink 1s steps(1) infinite; }
  @keyframes blink { 50% { opacity:0; } }
`;
const Lead = styled.p`
  font-size:1.05rem; line-height:1.7; max-width:560px;
  color:${p=>p.theme.textMuted}; margin-bottom:34px;
`;
const Buttons = styled.div` display:flex; gap:14px; flex-wrap:wrap; `;

const Right = styled.div`
  height:560px; @media(max-width:980px){ height:380px; }
`;

export default function Hero() {
  const skill = useTypewriter([
    'Full Stack Developer',
    'Software Engineer',
    'C++ Developer',
    'Problem Solver',
    'DSA Enthusiast',
  ]);

  const goTo = (id) => document.getElementById(id)?.scrollIntoView({behavior:'smooth'});

  return (
    <Section id="home">
      <Left>
        <Tag initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>AVAILABLE FOR HIRE</Tag>
        <Name initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
          Hello, I'm <span>Vivek Kumar</span>.
        </Name>
        <Type>I build as a <span>{skill}</span></Type>
        <Lead>
          I am a Computer Science student with a strong command of OOPs and DSA. Skilled in solving complex problems and building responsive  
web applications using modern technologies. 
        </Lead>
        <Buttons>
          <NeonButton whileTap={{scale:.96}} onClick={()=>goTo('projects')}>
            View Projects <FiArrowRight/>
          </NeonButton>
          <GhostButton whileTap={{scale:.96}} onClick={()=>goTo('resume')}>
            <FiDownload/> Resume
          </GhostButton>
          <GhostButton whileTap={{scale:.96}} onClick={()=>goTo('contact')}>
            <FiMail/> Contact
          </GhostButton>
        </Buttons>
      </Left>
      <Right>
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </Right>
    </Section>
  );
}
