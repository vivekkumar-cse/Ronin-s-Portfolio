# Frontend

React + Vite client.

## Scripts
```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Env
Create `.env`:
```
VITE_API_URL=http://localhost:5000/api
VITE_UPLOADS_BASE=http://localhost:5000
```

## Admin
Navigate to `/admin`, enter the same `ADMIN_PASSWORD` you set in the backend `.env`.
Password is held in `sessionStorage` and sent as `x-admin-password` header.

## Structure
```
src/
├── components/
│   ├── Navbar/  Hero/  About/  Skills/  Projects/  Experience/
│   ├── Education/  Resume/  Contact/  Footer/  Admin/
│   ├── three/    # R3F scenes (HeroScene)
│   └── common/   # Buttons, Loader, ScrollProgress, ParticleBackground, SectionTitle
├── context/      # ThemeContext (dark/light + styled-components)
├── hooks/        # useTypewriter
├── pages/        # Home, Admin
├── services/     # axios + API methods
└── styles/       # GlobalStyles (styled-components)
```
