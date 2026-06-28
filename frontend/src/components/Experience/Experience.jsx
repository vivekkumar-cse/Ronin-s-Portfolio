import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle.jsx';
import { ExperiencesAPI } from '../../services/api.js';

const Line = styled.div` position:relative; padding:20px 0;
  &::before{content:'';position:absolute;left:14px;top:0;bottom:0;width:2px;
    background:${p=>p.theme.gradient};box-shadow:0 0 12px ${p=>p.theme.primary};} `;
const Item = styled(motion.div)` position:relative; padding:0 0 40px 50px;
  &::before{content:'';position:absolute;left:7px;top:6px;width:18px;height:18px;
    border-radius:50%;background:${p=>p.theme.bg};
    border:3px solid ${p=>p.theme.accent};
    box-shadow:0 0 14px ${p=>p.theme.accent};} `;
const Card = styled.div.attrs({className:'glass'})`
  padding:24px;
  h3{font-size:1.2rem;}
  h4{font-family:'Rajdhani';font-weight:500;color:${p=>p.theme.accent};margin:4px 0 8px;}
  p{color:${p=>p.theme.textMuted};line-height:1.6;font-size:0.94rem;}
  ul{margin:12px 0 0 18px;color:${p=>p.theme.textMuted};font-size:0.92rem;}
  li{margin-bottom:4px;}
`;
const Meta = styled.div`
  display:flex;gap:12px;flex-wrap:wrap;font-family:'JetBrains Mono';font-size:0.78rem;
  color:${p=>p.theme.textMuted};margin-bottom:10px;
  span{padding:3px 10px;border-radius:6px;border:1px solid ${p=>p.theme.surfaceBorder};}
`;
const Tags = styled.div`display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;
  span{font-family:'JetBrains Mono';font-size:0.7rem;padding:4px 10px;border-radius:6px;
    background:${p=>p.theme.gradientSoft};border:1px solid ${p=>p.theme.surfaceBorder};
    color:${p=>p.theme.accent};} `;

export default function Experience() {
  const [rows, setRows] = useState([]);
  useEffect(()=>{ ExperiencesAPI.list().then(setRows).catch(()=>{}); },[]);
  return (
    <section id="experience">
      <SectionTitle eyebrow="// 05 — Journey" title="Experience" />
      <Line>
        {rows.map((e,i)=>(
          <Item key={e.id} initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}}
                viewport={{once:true}} transition={{delay:i*0.1}}>
            <Card>
              <h3>{e.role}</h3>
              <h4>{e.company} {e.location && `• ${e.location}`}</h4>
              <Meta><span>{e.start_date} — {e.end_date}</span></Meta>
              {e.description && <p>{e.description}</p>}
              {e.responsibilities?.length>0 && <ul>{e.responsibilities.map(r=><li key={r}>{r}</li>)}</ul>}
              {e.technologies?.length>0 && <Tags>{e.technologies.map(t=><span key={t}>{t}</span>)}</Tags>}
            </Card>
          </Item>
        ))}
      </Line>
    </section>
  );
}
