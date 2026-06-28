import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar/Navbar.jsx';
import ScrollProgress from './components/common/ScrollProgress.jsx';
import ParticleBackground from './components/common/ParticleBackground.jsx';
import Loader from './components/common/Loader.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Admin = lazy(() => import('./pages/Admin.jsx'));

export default function App() {
  return (
    <>
      <ParticleBackground />
      <ScrollProgress />
      <Navbar />
      <Toaster position="top-right" toastOptions={{
        style: {
          background: 'rgba(15,5,30,0.95)', color: '#e0d4ff',
          border: '1px solid rgba(170,100,255,0.4)', backdropFilter: 'blur(12px)'
        }
      }}/>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Suspense>
    </>
  );
}
