import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import toast from 'react-hot-toast';
import { FiTrash2, FiEdit, FiPlus, FiX, FiLogOut, FiUpload } from 'react-icons/fi';
import { AuthAPI, ProjectsAPI, ContactAPI, assetUrl } from '../services/api.js';
import { NeonButton, GhostButton } from '../components/common/Buttons.jsx';

const Wrap = styled.main` padding:120px 6% 60px; min-height:100vh; `;
const Head = styled.div` display:flex; justify-content:space-between; align-items:center; margin-bottom:30px;
  h1{font-size:2rem; background:${p=>p.theme.gradient};
    -webkit-background-clip:text;background-clip:text;color:transparent;} `;
const Tabs = styled.div`display:flex; gap:10px; margin-bottom:24px;
  button{padding:10px 20px;border-radius:10px;font-family:'Orbitron';font-size:0.75rem;
    letter-spacing:2px;border:1px solid ${p=>p.theme.surfaceBorder};
    background:${p=>p.theme.surface};color:${p=>p.theme.text};}
  button.active{background:${p=>p.theme.gradient};color:#fff;border:none;} `;
const Card = styled.div.attrs({className:'glass'})` padding:20px; margin-bottom:14px; `;
const Row = styled.div` display:flex; justify-content:space-between; align-items:flex-start; gap:16px;
  h3{margin-bottom:6px;} p{color:${p=>p.theme.textMuted}; font-size:0.92rem;} `;
const Actions = styled.div` display:flex; gap:8px;
  button{width:36px;height:36px;border-radius:8px;display:grid;place-items:center;
    border:1px solid ${p=>p.theme.surfaceBorder};background:${p=>p.theme.surface};
    color:${p=>p.theme.text};} button:hover{color:${p=>p.theme.danger};} `;

const Form = styled.form` display:grid; gap:14px; max-width:760px;
  input,textarea{padding:12px;border-radius:10px;background:${p=>p.theme.bgAlt};
    color:${p=>p.theme.text};border:1px solid ${p=>p.theme.surfaceBorder};font-family:'Rajdhani';font-size:1rem;}
  label{font-family:'JetBrains Mono';font-size:0.75rem;color:${p=>p.theme.accent};letter-spacing:1.5px;text-transform:uppercase;}
  .row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
`;
const LoginWrap = styled.div`min-height:100vh;display:grid;place-items:center;padding:20px;`;
const LoginBox = styled.form.attrs({className:'glass'})`
  padding:40px; width:100%; max-width:420px; display:flex; flex-direction:column; gap:16px;
  h2{text-align:center;background:${p=>p.theme.gradient};
     -webkit-background-clip:text;background-clip:text;color:transparent;}
  input{padding:12px;border-radius:10px;background:${p=>p.theme.bgAlt};color:${p=>p.theme.text};
    border:1px solid ${p=>p.theme.surfaceBorder};font-family:'Rajdhani';font-size:1rem;}
`;

const empty = { title:'', description:'', image_url:'', tech_stack:'', features:'',
                github_url:'', live_url:'', featured:false, sort_order:0 };

export default function Admin() {
  const [authed, setAuthed] = useState(!!sessionStorage.getItem('admin_pw'));
  const [tab, setTab] = useState('projects');

  return authed
    ? <Dash tab={tab} setTab={setTab} onLogout={()=>{sessionStorage.removeItem('admin_pw'); setAuthed(false);}} />
    : <Login onAuthed={()=>setAuthed(true)} />;
}

function Login({ onAuthed }) {
  const [pw, setPw] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try {
      sessionStorage.setItem('admin_pw', pw);
      await AuthAPI.login(pw);
      toast.success('Welcome, Ronin ⚔️');
      onAuthed();
    } catch {
      sessionStorage.removeItem('admin_pw');
      toast.error('Invalid password');
    }
  };
  return (
    <LoginWrap>
      <LoginBox onSubmit={submit}>
        <h2>Admin Access</h2>
        <input type="password" placeholder="Admin password" value={pw} onChange={e=>setPw(e.target.value)}/>
        <NeonButton type="submit">Unlock</NeonButton>
      </LoginBox>
    </LoginWrap>
  );
}

function Dash({ tab, setTab, onLogout }) {
  return (
    <Wrap>
      <Head>
        <h1>RONIN ADMIN</h1>
        <GhostButton onClick={onLogout}><FiLogOut/> Logout</GhostButton>
      </Head>
      <Tabs>
        <button className={tab==='projects'?'active':''} onClick={()=>setTab('projects')}>Projects</button>
        <button className={tab==='messages'?'active':''} onClick={()=>setTab('messages')}>Messages</button>
      </Tabs>
      {tab === 'projects' ? <ProjectsAdmin/> : <MessagesAdmin/>}
    </Wrap>
  );
}

function ProjectsAdmin() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const load = () => ProjectsAPI.list().then(setItems);
  useEffect(()=>{ load(); },[]);

  const startNew = () => setEditing({ ...empty });
  const startEdit = (p) => setEditing({
    ...p,
    tech_stack: (p.tech_stack||[]).join(', '),
    features: (p.features||[]).join(', '),
  });

  const remove = async (id) => {
    if (!confirm('Delete this project?')) return;
    await ProjectsAPI.remove(id); toast.success('Deleted'); load();
  };

  const save = async (e) => {
    e.preventDefault();
    const payload = {
      ...editing,
      tech_stack: editing.tech_stack.split(',').map(s=>s.trim()).filter(Boolean),
      features: editing.features.split(',').map(s=>s.trim()).filter(Boolean),
      featured: !!editing.featured,
      sort_order: Number(editing.sort_order)||0,
    };
    try {
      if (editing.id) await ProjectsAPI.update(editing.id, payload);
      else await ProjectsAPI.create(payload);
      toast.success('Saved'); setEditing(null); load();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const upload = async (file) => {
    try {
      const { url } = await ProjectsAPI.upload(file);
      setEditing(s => ({...s, image_url:url}));
      toast.success('Image uploaded');
    } catch { toast.error('Upload failed'); }
  };

  if (editing) {
    return (
      <Form onSubmit={save}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h2>{editing.id ? 'Edit Project' : 'New Project'}</h2>
          <button type="button" onClick={()=>setEditing(null)} style={{padding:8}}><FiX/></button>
        </div>
        <div><label>Title</label><input value={editing.title} onChange={e=>setEditing({...editing,title:e.target.value})} required/></div>
        <div><label>Description</label><textarea rows={4} value={editing.description}
          onChange={e=>setEditing({...editing,description:e.target.value})} required/></div>
        <div><label>Image</label>
          <input type="file" accept="image/*" onChange={e=>e.target.files[0] && upload(e.target.files[0])}/>
          {editing.image_url && <img src={assetUrl(editing.image_url)} alt="" style={{marginTop:10,maxHeight:160,borderRadius:10}}/>}
        </div>
        <div className="row">
          <div><label>GitHub URL</label><input value={editing.github_url||''} onChange={e=>setEditing({...editing,github_url:e.target.value})}/></div>
          <div><label>Live URL</label><input value={editing.live_url||''} onChange={e=>setEditing({...editing,live_url:e.target.value})}/></div>
        </div>
        <div><label>Tech stack (comma-separated)</label><input value={editing.tech_stack} onChange={e=>setEditing({...editing,tech_stack:e.target.value})}/></div>
        <div><label>Features (comma-separated)</label><input value={editing.features} onChange={e=>setEditing({...editing,features:e.target.value})}/></div>
        <div className="row">
          <div><label>Sort order</label><input type="number" value={editing.sort_order} onChange={e=>setEditing({...editing,sort_order:e.target.value})}/></div>
          <div><label>Featured</label>
            <select value={editing.featured ? '1':'0'} onChange={e=>setEditing({...editing,featured:e.target.value==='1'})}
              style={{padding:12,borderRadius:10,border:'1px solid rgba(255,255,255,.2)'}}>
              <option value="0">No</option><option value="1">Yes</option>
            </select>
          </div>
        </div>
        <NeonButton type="submit"><FiUpload/> Save Project</NeonButton>
      </Form>
    );
  }

  return (
    <>
      <NeonButton onClick={startNew} style={{marginBottom:20}}><FiPlus/> New Project</NeonButton>
      {items.map(p => (
        <Card key={p.id}>
          <Row>
            <div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </div>
            <Actions>
              <button onClick={()=>startEdit(p)}><FiEdit/></button>
              <button onClick={()=>remove(p.id)}><FiTrash2/></button>
            </Actions>
          </Row>
        </Card>
      ))}
    </>
  );
}

function MessagesAdmin() {
  const [msgs, setMsgs] = useState([]);
  useEffect(()=>{ ContactAPI.list().then(setMsgs).catch(()=>toast.error('Failed to load')); },[]);
  const remove = async (id) => {
    if (!confirm('Delete this message?')) return;
    await ContactAPI.remove(id); setMsgs(m => m.filter(x => x.id !== id)); toast.success('Deleted');
  };
  return (
    <>
      {msgs.length === 0 && <p>No messages yet.</p>}
      {msgs.map(m => (
        <Card key={m.id}>
          <Row>
            <div>
              <h3>{m.subject || '(no subject)'}</h3>
              <p style={{margin:'6px 0',fontSize:'0.8rem'}}>
                <strong>{m.name}</strong> &lt;{m.email}&gt; · {new Date(m.created_at).toLocaleString()}
              </p>
              <p style={{whiteSpace:'pre-wrap'}}>{m.message}</p>
            </div>
            <Actions><button onClick={()=>remove(m.id)}><FiTrash2/></button></Actions>
          </Row>
        </Card>
      ))}
    </>
  );
}
