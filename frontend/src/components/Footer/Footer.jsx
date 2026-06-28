import React from 'react';
import styled from 'styled-components';
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';

const Wrap = styled.footer`
  padding:40px 8%; margin-top:60px;
  border-top:1px solid ${p=>p.theme.surfaceBorder};
  display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:20px;
`;
const Brand = styled.div`
  font-family:'Orbitron'; font-weight:900; letter-spacing:3px;
  background:${p=>p.theme.gradient};
  -webkit-background-clip:text;background-clip:text;color:transparent;
`;
const Small = styled.p`font-size:0.85rem;color:${p=>p.theme.textMuted};`;
const Social = styled.div`display:flex;gap:14px;
  a{color:${p=>p.theme.textMuted};} a:hover{color:${p=>p.theme.primary};} `;

export default function Footer() {
  return (
    <Wrap>
      <Brand>RONIN PORTFOLIO</Brand>
      <Small>© {new Date().getFullYear()} Ronin Portfolio — Crafted with React, Three.js & 侍 Spirit</Small>
      <Social>
        <a href="https://github.com/vivekkumar-cse" target="_blank" rel="noreferrer"><FiGithub/></a>
        <a href="https://linkedin.com/in/vivek2002kumar" target="_blank" rel="noreferrer"><FiLinkedin/></a>
        {/* <a href="https://twitter.com" target="_blank" rel="noreferrer"><FiTwitter/></a> */}
        <a href="mailto:kumarvivek2k22@gmail.com"><FiMail/></a>
      </Social>
    </Wrap>
  );
}
