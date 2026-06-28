import React from 'react';
import Hero from '../components/Hero/Hero.jsx';
import About from '../components/About/About.jsx';
import Skills from '../components/Skills/Skills.jsx';
import Projects from '../components/Projects/Projects.jsx';
import Experience from '../components/Experience/Experience.jsx';
import Education from '../components/Education/Education.jsx';
import Resume from '../components/Resume/Resume.jsx';
import Contact from '../components/Contact/Contact.jsx';
import Footer from '../components/Footer/Footer.jsx';

export default function Home() {
  return (
    <main>
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <Experience/>
      <Education/>
      <Resume/>
      <Contact/>
      <Footer/>
    </main>
  );
}
