import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle.jsx';
import { ProjectsAPI, assetUrl } from '../../services/api.js';

const Grid = styled.div`
  display:grid; gap:26px;
  grid-template-columns:repeat(auto-fill, minmax(330px,1fr));
`;
const Card = styled(motion.article).attrs({className:'glass'})`
  overflow:hidden; cursor:pointer;
  transition:transform .35s, box-shadow .35s;
  &:hover { transform:translateY(-8px); box-shadow:0 16px 50px ${p=>p.theme.primary}55; }
`;
const Cover = styled.div`
  height:200px; background:${p=>p.theme.gradientSoft};
  position:relative; overflow:hidden;
  img { width:100%; height:100%; object-fit:cover; transition:transform .6s; }
  &:hover img { transform:scale(1.08); }
  &::after { content:''; position:absolute; inset:0;
    background:linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.6)); }
`;
const Body = styled.div`
  padding:22px;
  h3 { font-size:1.2rem; margin-bottom:10px; }
  p  { color:${p=>p.theme.textMuted}; font-size:0.92rem; line-height:1.5; margin-bottom:14px;
       display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
`;
const Tags = styled.div`
  display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;
  span { font-family:'JetBrains Mono'; font-size:0.7rem; padding:4px 10px;
         border-radius:6px; background:${p=>p.theme.gradientSoft};
         border:1px solid ${p=>p.theme.surfaceBorder}; color:${p=>p.theme.accent}; }
`;
const Links = styled.div`
  display:flex; gap:14px;
  a { display:inline-flex; align-items:center; gap:6px; font-size:0.85rem;
      color:${p=>p.theme.primary}; }
  a:hover { color:${p=>p.theme.accent}; }
`;
const ModalOverlay = styled(motion.div)`
  position:fixed; inset:0; background:rgba(0,0,0,0.8); backdrop-filter:blur(8px);
  z-index:200; display:grid; place-items:center; padding:20px;
`;
const Modal = styled(motion.div).attrs({className:'glass'})`
  max-width:780px; width:100%; max-height:90vh; overflow-y:auto;
  position:relative;
`;
const Close = styled.button`
  position:absolute; top:14px; right:14px; width:38px; height:38px; border-radius:50%;
  background:${p=>p.theme.surface}; border:1px solid ${p=>p.theme.surfaceBorder};
  display:grid; place-items:center; color:${p=>p.theme.text};
  &:hover { color:${p=>p.theme.danger}; }
`;
const MImg = styled.div` height:280px; overflow:hidden; img{width:100%;height:100%;object-fit:cover;} `;
const MBody = styled.div`
  padding:28px; h2{font-size:1.6rem;margin-bottom:14px;}
  ul{ margin:14px 0 18px 18px; color:${p=>p.theme.textMuted}; }
  li{ margin-bottom:6px; }
`;

export default function Projects() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(null);
  useEffect(() => { ProjectsAPI.list().then(setItems).catch(()=>{}); }, []);

  return (
    <section id="projects">
      <SectionTitle eyebrow="// 04 — Work" title="Featured Projects" />
      <Grid>
        {items.map((p, i) => (
          <Card key={p.id} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
                viewport={{once:true}} transition={{delay:i*0.08}}
                onClick={()=>setActive(p)}>
            <Cover>{p.image_url && <img src={assetUrl(p.image_url)} alt={p.title} loading="lazy"/>}</Cover>
            <Body>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <Tags>{(p.tech_stack||[]).slice(0,4).map(t => <span key={t}>{t}</span>)}</Tags>
              <Links onClick={e=>e.stopPropagation()}>
                {p.github_url && <a href={p.github_url} target="_blank" rel="noreferrer"><FiGithub/> Code</a>}
                {p.live_url && <a href={p.live_url} target="_blank" rel="noreferrer"><FiExternalLink/> Live</a>}
              </Links>
            </Body>
          </Card>
        ))}
      </Grid>

      <AnimatePresence>
        {active && (
          <ModalOverlay initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActive(null)}>
            <Modal initial={{scale:.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:.9,opacity:0}}
                   onClick={e=>e.stopPropagation()}>
              <Close onClick={()=>setActive(null)}><FiX/></Close>
              {active.image_url && <MImg><img src={assetUrl(active.image_url)} alt={active.title}/></MImg>}
              <MBody>
                <h2>{active.title}</h2>
                <Tags>{(active.tech_stack||[]).map(t => <span key={t}>{t}</span>)}</Tags>
                <p style={{color:'inherit',lineHeight:1.7}}>{active.description}</p>
                {active.features?.length > 0 && <>
                  <h4 style={{marginTop:18}}>Features</h4>
                  <ul>{active.features.map(f => <li key={f}>{f}</li>)}</ul>
                </>}
                <Links>
                  {active.github_url && <a href={active.github_url} target="_blank" rel="noreferrer"><FiGithub/> GitHub</a>}
                  {active.live_url && <a href={active.live_url} target="_blank" rel="noreferrer"><FiExternalLink/> Live Demo</a>}
                </Links>
              </MBody>
            </Modal>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </section>
  );
}
