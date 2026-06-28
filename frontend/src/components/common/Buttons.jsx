import React from 'react';
import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';

const base = css`
  position:relative; display:inline-flex; align-items:center; gap:10px;
  padding:14px 28px; border-radius:12px;
  font-family:'Orbitron', sans-serif; font-weight:600;
  font-size:0.85rem; letter-spacing:2px; text-transform:uppercase;
  cursor:pointer; transition:transform .2s ease, box-shadow .25s ease;
  &:hover { transform:translateY(-2px); }
`;
export const NeonButton = styled(motion.button)`
  ${base};
  background:${p=>p.theme.gradient};
  color:#fff;
  box-shadow:${p=>p.theme.shadowGlow};
  &:hover { box-shadow:0 0 36px ${p=>p.theme.primaryGlow}; }
`;
export const GhostButton = styled(motion.button)`
  ${base};
  background:transparent;
  color:${p=>p.theme.text};
  border:1px solid ${p=>p.theme.primary};
  &:hover { background:${p=>p.theme.gradientSoft}; box-shadow:0 0 18px ${p=>p.theme.primary}55; }
`;
