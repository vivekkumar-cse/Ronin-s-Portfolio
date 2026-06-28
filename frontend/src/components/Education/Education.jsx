import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle.jsx';
import { EducationAPI } from '../../services/api.js';

const Line = styled.div`
  position:relative; padding:20px 0;
  &::before {
    content:''; position:absolute; left:14px; top:0; bottom:0; width:2px;
    background:${p=>p.theme.gradient};
    box-shadow:0 0 12px ${p=>p.theme.primary};
  }
`;
const Item = styled(motion.div)`
  position:relative; padding:0 0 36px 50px;
  &::before {
    content:''; position:absolute; left:7px; top:6px; width:18px; height:18px;
    border-radius:50%; background:${p=>p.theme.bg};
    border:3px solid ${p=>p.theme.primary};
    box-shadow:0 0 14px ${p=>p.theme.primary};
  }
`;
const Card = styled.div.attrs({className:'glass'})`
  padding:22px 24px;
  h3 { font-size:1.15rem; margin-bottom:6px; }
  h4 { font-family:'Rajdhani'; font-weight:500; font-size:1rem; color:${p=>p.theme.accent}; margin-bottom:6px; }
  p { color:${p=>p.theme.textMuted}; font-size:0.92rem; line-height:1.5; }
`;
const Meta = styled.div`
  display:flex; gap:14px; font-family:'JetBrains Mono'; font-size:0.78rem;
  color:${p=>p.theme.textMuted}; margin:8px 0 10px;
  span { padding:3px 10px; border-radius:6px; border:1px solid ${p=>p.theme.surfaceBorder}; }
`;

export default function Education() {
  const [rows, setRows] = useState([]);
  useEffect(() => { EducationAPI.list().then(setRows).catch(()=>{}); }, []);

  return (
    <section id="education">
      <SectionTitle eyebrow="// 02 — Path of Learning" title="Education" />
      <Line>
        {rows.map((e, i) => (
          <Item key={e.id} initial={{opacity:0, x:-30}} whileInView={{opacity:1,x:0}}
                viewport={{once:true}} transition={{delay:i*0.1}}>
            <Card>
              <h3>{e.degree}</h3>
              <h4>{e.institution} {e.location && `• ${e.location}`}</h4>
              <Meta>
                <span>{e.start_year} — {e.end_year}</span>
                {e.grade && <span>{e.grade}</span>}
              </Meta>
              {e.description && <p>{e.description}</p>}
            </Card>
          </Item>
        ))}
      </Line>
    </section>
  );
}
