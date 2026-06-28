import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext.jsx';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

const Bar = styled(motion.nav)`
  position:fixed; top:0; left:0; right:0; z-index:100;
  padding:14px 8%;
  display:flex; align-items:center; justify-content:space-between;
  backdrop-filter:blur(18px);
  background:${p => p.$scrolled ? p.theme.surface : 'transparent'};
  border-bottom:1px solid ${p => p.$scrolled ? p.theme.surfaceBorder : 'transparent'};
  transition:background .3s, border-color .3s;
`;
const Logo = styled.a`
  font-family:'Orbitron'; font-weight:900; font-size:1.4rem;
  background:${p=>p.theme.gradient};
  -webkit-background-clip:text; background-clip:text; color:transparent;
  letter-spacing:3px;
`;
const Links = styled.ul`
  display:flex; gap:30px; list-style:none;
  @media (max-width:880px){ display:none; }
`;
const Link = styled.a`
  position:relative; font-weight:500; font-size:0.95rem; letter-spacing:0.5px;
  padding:6px 2px; color:${p => p.$active ? p.theme.primary : p.theme.text};
  &::after {
    content:''; position:absolute; left:0; bottom:-4px; height:2px;
    width:${p => p.$active ? '100%' : '0'};
    background:${p=>p.theme.gradient};
    transition:width .25s ease;
    box-shadow:0 0 8px ${p=>p.theme.primary};
  }
  &:hover::after { width:100%; }
`;
const Right = styled.div` display:flex; gap:14px; align-items:center; `;
const IconBtn = styled.button`
  width:40px; height:40px; display:grid; place-items:center;
  border-radius:10px; border:1px solid ${p=>p.theme.surfaceBorder};
  background:${p=>p.theme.surface};
  color:${p=>p.theme.text}; backdrop-filter:blur(10px);
  &:hover { color:${p=>p.theme.primary}; box-shadow:0 0 14px ${p=>p.theme.primary}55; }
`;
const Burger = styled(IconBtn)`
  @media (min-width:881px){ display:none; }
`;
const Mobile = styled(motion.div)`
  position:fixed; top:70px; left:0; right:0;
  padding:24px 8%; display:flex; flex-direction:column; gap:18px;
  background:${p=>p.theme.surface}; backdrop-filter:blur(18px);
  border-bottom:1px solid ${p=>p.theme.surfaceBorder};
  z-index:99;
`;

export default function Navbar() {
  const { mode, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      // spy
      let current = 'home';
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= 120) current = l.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Bar $scrolled={scrolled} initial={{y:-80}} animate={{y:0}} transition={{duration:.5}}>
        <Logo href="#home" onClick={(e)=>{e.preventDefault();go('home');}}>RONIN PORTFOLIO</Logo>
        <Links>
          {links.map(l => (
            <li key={l.id}>
              <Link href={`#${l.id}`} $active={active === l.id}
                onClick={(e)=>{e.preventDefault(); go(l.id);}}>
                {l.label}
              </Link>
            </li>
          ))}
        </Links>
        <Right>
          <IconBtn onClick={toggle} aria-label="Toggle theme">
            {mode === 'dark' ? <FiSun/> : <FiMoon/>}
          </IconBtn>
          <Burger onClick={()=>setOpen(o=>!o)} aria-label="Menu">
            {open ? <FiX/> : <FiMenu/>}
          </Burger>
        </Right>
      </Bar>
      <AnimatePresence>
        {open && (
          <Mobile initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
            {links.map(l => (
              <Link key={l.id} href={`#${l.id}`} $active={active === l.id}
                onClick={(e)=>{e.preventDefault();go(l.id);}}>{l.label}</Link>
            ))}
          </Mobile>
        )}
      </AnimatePresence>
    </>
  );
}
