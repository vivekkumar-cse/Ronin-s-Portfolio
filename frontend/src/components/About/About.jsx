import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiCode, FiShield, FiZap, FiServer } from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle.jsx';

const Grid = styled.div`
  display:grid; gap:30px;
  grid-template-columns:1.1fr 1fr;
  @media(max-width:900px){ grid-template-columns:1fr; }
`;
const Card = styled(motion.div).attrs({className:'glass'})`
  padding:32px; transition:transform .3s, box-shadow .3s;
  &:hover { transform:translateY(-6px); box-shadow:0 12px 40px ${p=>p.theme.primary}33; }
`;
const Lead = styled.p`
  font-size:1.05rem; line-height:1.8; color:${p=>p.theme.textMuted}; margin-bottom:18px;
`;
const Stats = styled.div`
  display:grid; grid-template-columns:repeat(2,1fr); gap:20px; margin-top:20px;
`;
const Stat = styled.div`
  padding:18px; border-radius:14px; border:1px solid ${p=>p.theme.surfaceBorder};
  background:${p=>p.theme.gradientSoft};
  h4 { font-size:1.8rem; background:${p=>p.theme.gradient};
       -webkit-background-clip:text; background-clip:text; color:transparent; }
  p { font-size:0.85rem; color:${p=>p.theme.textMuted}; letter-spacing:1px; text-transform:uppercase; }
`;
const Pills = styled.div`
  display:grid; grid-template-columns:repeat(2,1fr); gap:18px;
`;
const Pill = styled.div`
  display:flex; gap:14px; align-items:flex-start;
  padding:18px; border-radius:14px;
  background:${p=>p.theme.surface}; border:1px solid ${p=>p.theme.surfaceBorder};
  svg { width:32px; height:32px; color:${p=>p.theme.primary}; flex-shrink:0; }
  h5 { font-size:1rem; margin-bottom:4px; }
  p { font-size:0.85rem; color:${p=>p.theme.textMuted}; line-height:1.5; }
`;

export default function About() {
  return (
    <section id="about">
      <SectionTitle eyebrow="// 01 — Who I Am " title="About VIVEK" />
      <Grid>
        <Card initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
          <Lead>
            I am a Computer Science student with a strong command of OOPs and DSA. Skilled in solving complex problems and building responsive  
web applications using modern technologies. 
          </Lead>
          {/* <Lead>
            My passion lies at the intersection of <strong>design</strong>, <strong>engineering</strong> 
             and <strong>security</strong> — building products that recruiters and end-users both
            remember.
          </Lead> */}
          <Stats>
            <Stat><h4>N/A</h4><p>Projects shipped</p></Stat>
            <Stat><h4>N/A</h4><p>Technologies</p></Stat>
            <Stat><h4>N/A</h4><p>Years coding</p></Stat>
            <Stat><h4>∞</h4><p>Cups of coffee</p></Stat>
          </Stats>
        </Card>
        <Card initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
          <Pills>
            <Pill><FiCode/><div><h5>Frontend Development</h5><p>React.js, responsive interfaces, modern UI/UX & interactive web apps.</p></div></Pill>
            <Pill><FiServer/><div><h5>Backend Systems</h5><p>Node.js, Express, REST APIs, MySQL & scalable backend architecture.</p></div></Pill>
            <Pill><FiShield/><div><h5>Problem Solving</h5><p>DSA, OOPs, algorithmic thinking & optimized application development.</p></div></Pill>
            <Pill><FiZap/><div><h5>Software Engineering</h5><p>Clean code, scalable systems & efficient full stack development.</p></div></Pill>
          </Pills>
        </Card>
      </Grid>
    </section>
  );
}
