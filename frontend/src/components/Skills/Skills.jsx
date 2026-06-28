import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import * as Si from 'react-icons/si';
import { FiCode } from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle.jsx';
import { SkillsAPI } from '../../services/api.js';

const CATS = ['Languages', 'Web Technologies', 'Database', 'Tools', 'CORE CS'];

const Tabs = styled.div`
  display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-bottom:36px;
`;
const Tab = styled.button`
  padding:10px 22px; border-radius:999px; font-family:'Orbitron'; font-size:0.78rem;
  letter-spacing:2px; text-transform:uppercase;
  background:${p => p.$active ? p.theme.gradient : p.theme.surface};
  color:${p => p.$active ? '#fff' : p.theme.text};
  border:1px solid ${p=>p.theme.surfaceBorder};
  box-shadow:${p => p.$active ? p.theme.shadowGlow : 'none'};
  transition:all .2s;
`;
const Grid = styled.div`
  display:grid; gap:18px;
  grid-template-columns:repeat(auto-fill, minmax(260px,1fr));
`;
const Card = styled(motion.div).attrs({className:'glass'})`
  padding:20px; display:flex; flex-direction:column; gap:12px;
  transition:transform .3s;
  &:hover { transform:translateY(-4px) rotateX(4deg); box-shadow:0 14px 40px ${p=>p.theme.primary}40; }
`;
const Head = styled.div`
  display:flex; align-items:center; gap:14px;
  svg { width:30px; height:30px; color:${p=>p.theme.primary}; }
  h4 { font-size:1.05rem; }
  span { margin-left:auto; font-family:'JetBrains Mono'; color:${p=>p.theme.accent}; font-size:0.85rem; }
`;
// const BarOuter = styled.div`
//   height:8px; border-radius:4px; background:${p=>p.theme.surfaceBorder}; overflow:hidden;
// `;
// const BarInner = styled(motion.div)`
//   height:100%; background:${p=>p.theme.gradient};
//   box-shadow:0 0 10px ${p=>p.theme.primary};
// `;

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [cat, setCat] = useState('frontend');
  useEffect(() => { SkillsAPI.list().then(setSkills).catch(()=>{}); }, []);
  const filtered = skills.filter(s => s.category === cat);

  return (
    <section id="skills">
      <SectionTitle eyebrow="// 03 — Arsenal" title="Skills & Tech" />
      <Tabs>
        {CATS.map(c => (
          <Tab key={c} $active={c === cat} onClick={()=>setCat(c)}>{c}</Tab>
        ))}
      </Tabs>
      <Grid>
        {filtered.map((s, i) => {
          const Icon = Si[s.icon] || FiCode;
          return (
            <Card key={s.id} initial={{opacity:0, y:20}} whileInView={{opacity:1,y:0}}
                  viewport={{once:true}} transition={{delay:i*0.05}}>
              <Head><Icon/><h4>{s.name}</h4></Head>
              {/* <BarOuter>
                <BarInner initial={{width:0}} whileInView={{width:`${s.level}%`}}
                          viewport={{once:true}} transition={{duration:1.1, ease:'easeOut'}}/>
              </BarOuter> */}
            </Card>
          );
        })}
      </Grid>
    </section>
  );
}
