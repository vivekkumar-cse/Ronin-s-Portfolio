import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiSend, FiMail, FiMapPin, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle.jsx';
import { NeonButton } from '../common/Buttons.jsx';
import { ContactAPI } from '../../services/api.js';

const Grid = styled.div`
  display:grid; gap:30px;
  grid-template-columns:1fr 1.3fr;
  @media(max-width:880px){ grid-template-columns:1fr; }
`;
const Side = styled(motion.div).attrs({className:'glass'})`
  padding:32px; display:flex; flex-direction:column; gap:22px;
  h3{font-size:1.4rem;}
  p{color:${p=>p.theme.textMuted}; line-height:1.6;}
`;
const Info = styled.div`
  display:flex; gap:14px; align-items:center;
  svg{width:36px;height:36px;color:${p=>p.theme.primary};
      padding:8px;border-radius:10px;background:${p=>p.theme.gradientSoft};
      border:1px solid ${p=>p.theme.surfaceBorder};}
  small{display:block;color:${p=>p.theme.textMuted};font-size:0.8rem;}
`;
const Socials = styled.div`
  display:flex; gap:10px; margin-top:auto;
  a{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;
    border:1px solid ${p=>p.theme.surfaceBorder}; background:${p=>p.theme.surface};
    color:${p=>p.theme.text};}
  a:hover{color:${p=>p.theme.primary}; box-shadow:0 0 14px ${p=>p.theme.primary}66;}
`;
const Form = styled(motion.form).attrs({className:'glass'})`
  padding:32px; display:flex; flex-direction:column; gap:16px;
`;
const Field = styled.div`
  display:flex; flex-direction:column; gap:6px;
  label{font-family:'JetBrains Mono';font-size:0.78rem;letter-spacing:1.5px;
        color:${p=>p.theme.accent}; text-transform:uppercase;}
  input,textarea{
    width:100%; padding:12px 14px; border-radius:10px;
    background:${p=>p.theme.bgAlt}; color:${p=>p.theme.text};
    border:1px solid ${p=>p.theme.surfaceBorder};
    font-family:'Rajdhani'; font-size:1rem;
    transition:border .2s, box-shadow .2s;
  }
  input:focus,textarea:focus{
    outline:none; border-color:${p=>p.theme.primary};
    box-shadow:0 0 0 3px ${p=>p.theme.primary}33;
  }
`;
const Row = styled.div`display:grid;grid-template-columns:1fr 1fr;gap:16px;
  @media(max-width:600px){grid-template-columns:1fr;} `;

export default function Contact() {
  const [form, setForm] = useState({name:'', email:'', subject:'', message:''});
  const [busy, setBusy] = useState(false);

  const update = (k) => (e) => setForm(f => ({...f, [k]:e.target.value}));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return toast.error('Please fill in all required fields');
    }
    setBusy(true);
    try {
      await ContactAPI.send(form);
      toast.success('Message sent — Ronin will reply soon ⚔️');
      setForm({name:'',email:'',subject:'',message:''});
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to send message');
    } finally { setBusy(false); }
  };

  return (
    <section id="contact">
      <SectionTitle eyebrow="// 07 — Reach Out" title="Get In Touch" />
      <Grid>
        <Side initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
          <h3>Let's build something legendary.</h3>
          <p>Got a project, role, or wild idea? Drop a message — I read every one.</p>
          <Info><FiMail/><div><strong>kumarvivek2k22@gmail.com</strong><small>Email</small></div></Info>
          <Info><FiMapPin/><div><strong>India — Remote-friendly</strong><small>Location</small></div></Info>
          <Socials>
            <a href="https://github.com//vivekkumar-cse" target="_blank" rel="noreferrer"><FiGithub/></a>
            <a href="https://linkedin.com//in//vivek2002kumar" target="_blank" rel="noreferrer"><FiLinkedin/></a>
            <a href="mailto:kumarvivek2k22@gmail.com"><FiMail/></a>
          </Socials>
        </Side>

        <Form onSubmit={onSubmit} initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
          <Row>
            <Field><label>Name *</label>
              <input value={form.name} onChange={update('name')} maxLength={150} required/></Field>
            <Field><label>Email *</label>
              <input type="email" value={form.email} onChange={update('email')} maxLength={200} required/></Field>
          </Row>
          <Field><label>Subject</label>
            <input value={form.subject} onChange={update('subject')} maxLength={250}/></Field>
          <Field><label>Message *</label>
            <textarea rows={6} value={form.message} onChange={update('message')} maxLength={5000} required/></Field>
          <div>
            <NeonButton type="submit" disabled={busy} whileTap={{scale:.96}}>
              {busy ? 'Sending…' : <>Send Message <FiSend/></>}
            </NeonButton>
          </div>
        </Form>
      </Grid>
    </section>
  );
}
