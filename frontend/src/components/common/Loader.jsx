import React from 'react';
import styled, { keyframes } from 'styled-components';

const spin = keyframes`to{transform:rotate(360deg)}`;
const Wrap = styled.div`
  position:fixed; inset:0; display:grid; place-items:center;
  background:${p=>p.theme.bg}; z-index:9999;
`;
const Ring = styled.div`
  width:80px; height:80px; border-radius:50%;
  border:3px solid transparent;
  border-top-color:${p=>p.theme.primary};
  border-right-color:${p=>p.theme.accent};
  animation:${spin} 1s linear infinite;
  box-shadow:0 0 30px ${p=>p.theme.primary};
`;
export default function Loader() { return <Wrap><Ring/></Wrap>; }
