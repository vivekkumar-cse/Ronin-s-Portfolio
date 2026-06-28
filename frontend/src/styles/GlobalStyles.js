import { createGlobalStyle } from 'styled-components';

export default createGlobalStyle`
  *,*::before,*::after { box-sizing:border-box; margin:0; padding:0; }
  html { scroll-behavior:smooth; }
  body {
    font-family:'Rajdhani', system-ui, sans-serif;
    background:${p => p.theme.bg};
    color:${p => p.theme.text};
    overflow-x:hidden;
    min-height:100vh;
    transition:background .4s ease,color .4s ease;
    -webkit-font-smoothing:antialiased;
  }
  body::before {
    content:''; position:fixed; inset:0;
    background:
      radial-gradient(900px 600px at 10% 0%, rgba(168,85,247,0.18), transparent 60%),
      radial-gradient(800px 500px at 100% 100%, rgba(34,211,238,0.12), transparent 60%);
    pointer-events:none; z-index:-2;
  }
  h1,h2,h3,h4 { font-family:'Orbitron', sans-serif; letter-spacing:0.02em; line-height:1.15; }
  code, pre { font-family:'JetBrains Mono', monospace; }
  a { color:inherit; text-decoration:none; }
  button { font-family:inherit; cursor:pointer; border:none; background:none; color:inherit; }
  img { max-width:100%; display:block; }

  ::selection { background:${p => p.theme.primary}; color:#fff; }
  ::-webkit-scrollbar { width:10px; }
  ::-webkit-scrollbar-track { background:${p => p.theme.bg}; }
  ::-webkit-scrollbar-thumb {
    background:linear-gradient(${p => p.theme.primary},${p => p.theme.accent});
    border-radius:8px;
  }

  .glass {
    background:${p => p.theme.surface};
    backdrop-filter:blur(18px);
    -webkit-backdrop-filter:blur(18px);
    border:1px solid ${p => p.theme.surfaceBorder};
    border-radius:18px;
  }

  section { padding:120px 8% 80px; position:relative; }
  @media (max-width: 768px) { section { padding:90px 5% 60px; } }
`;
