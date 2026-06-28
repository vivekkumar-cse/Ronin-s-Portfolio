import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiDownload, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle.jsx';
import { NeonButton } from '../common/Buttons.jsx';
import { ResumeAPI, assetUrl } from '../../services/api.js';

const Wrap = styled.div.attrs({className:'glass'})` padding:40px; `;
const Head = styled.div`
  display:flex; gap:20px; justify-content:space-between; flex-wrap:wrap;
  margin-bottom:30px; padding-bottom:24px; border-bottom:1px solid ${p=>p.theme.surfaceBorder};
  h2{font-size:2rem;background:${p=>p.theme.gradient};
     -webkit-background-clip:text;background-clip:text;color:transparent;}
  h3{font-family:'Rajdhani';font-weight:500;color:${p=>p.theme.accent};font-size:1.1rem;margin-top:4px;}
`;
const Meta = styled.div`
  display:flex; flex-direction:column; gap:6px;
  font-family:'JetBrains Mono'; font-size:0.85rem; color:${p=>p.theme.textMuted};
  div{display:flex; gap:8px; align-items:center;} svg{color:${p=>p.theme.primary};}
`;
const Grid = styled.div`
  display:grid; gap:30px;
  grid-template-columns:repeat(2, 1fr);
  @media(max-width:780px){ grid-template-columns:1fr; }
`;
const Block = styled(motion.div)`
  h4{font-family:'Orbitron';font-size:0.95rem;letter-spacing:2px;margin-bottom:12px;
     color:${p=>p.theme.primary};text-transform:uppercase;}
  ul{list-style:none; display:flex; flex-direction:column; gap:8px;}
  li{padding:10px 14px; background:${p=>p.theme.gradientSoft};
     border:1px solid ${p=>p.theme.surfaceBorder}; border-radius:10px; font-size:0.92rem;
     color:${p=>p.theme.text};}
  li strong{display:block; color:${p=>p.theme.accent}; font-size:0.85rem; margin-bottom:2px;}
`;
const Skills = styled.div`
  display:flex; flex-wrap:wrap; gap:8px;
  span{font-family:'JetBrains Mono';font-size:0.78rem;padding:5px 12px;border-radius:6px;
       background:${p=>p.theme.surface};border:1px solid ${p=>p.theme.surfaceBorder};}
`;
const Bottom = styled.div` text-align:center; margin-top:32px; `;
const Lead = styled.p` color:${p=>p.theme.textMuted}; line-height:1.7; margin-bottom:24px; `;

export default function Resume() {
  const [r, setR] = useState(null);
  useEffect(()=>{ ResumeAPI.get().then(setR).catch(()=>{}); },[]);
  if (!r) return null;
  const t = r.technical_skills || {};

  return (
    <section id="resume">
      <SectionTitle eyebrow="// 06 — Profile" title="Resume" />
      <Wrap>
        <Head>
          <div>
            <h2>{r.full_name}</h2>
            <h3>{r.title}</h3>
          </div>
          <Meta>
            {r.email && <div><FiMail/> {r.email}</div>}
            {r.phone && <div><FiPhone/> {r.phone}</div>}
            {r.location && <div><FiMapPin/> {r.location}</div>}
          </Meta>
        </Head>

        {r.career_objective && <Lead>{r.career_objective}</Lead>}

        <Grid>
          <Block initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h4>Technical Skills</h4>
            {Object.entries(t).map(([k,v]) => (
              <div key={k} style={{marginBottom:14}}>
                <div style={{fontSize:'.85rem',color:'inherit',opacity:.8,marginBottom:6}}>{k}</div>
                <Skills>{(v||[]).map(s => <span key={s}>{s}</span>)}</Skills>
              </div>
            ))}
          </Block>

          <Block initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h4>Internships</h4>
            <ul>{(r.internships||[]).map((x,i)=>(
              <li key={i}><strong>{x.company} — {x.role}</strong>{x.period}</li>
            ))}</ul>
          </Block>

          <Block initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h4>Leadership</h4>
            <ul>{(r.leadership||[]).map((x,i)=><li key={i}>{x}</li>)}</ul>
          </Block>

          <Block initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h4>Extracurricular</h4>
            <ul>{(r.basketball||[]).map((x,i)=><li key={i}>{x}</li>)}</ul>
          </Block>

          <Block initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h4>Certifications</h4>
            <ul>{(r.certifications||[]).map((x,i)=><li key={i}>{x}</li>)}</ul>
          </Block>

          <Block initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h4>Achievements</h4>
            <ul>{(r.achievements||[]).map((x,i)=><li key={i}>{x}</li>)}</ul>
          </Block>

          <Block initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h4>Languages</h4>
            <Skills>{(r.languages||[]).map(s => <span key={s}>{s}</span>)}</Skills>
          </Block>

          <Block initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h4>Soft Skills</h4>
            <Skills>{(r.soft_skills||[]).map(s => <span key={s}>{s}</span>)}</Skills>
          </Block>
        </Grid>

        <Bottom>
          {r.resume_pdf_url && (
            <a href={assetUrl(r.resume_pdf_url)} download target="_blank" rel="noreferrer">
              <NeonButton><FiDownload/> Download Resume PDF</NeonButton>
            </a>
          )}
        </Bottom>
      </Wrap>
    </section>
  );
}
