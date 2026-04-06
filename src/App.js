import React, { useState, useRef, useCallback, useEffect } from 'react';

const GAPI_CLIENT_ID = '942140698603-6hfm8i2qi239cl3i0qb9d8rd179d5467.apps.googleusercontent.com';
const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
const FOLDER_NAME = 'SriKDU_Resources';
const ADMIN_GOOGLE_EMAIL = 'wanzulhelmi93@gmail.com';

const Icon = ({ d, size=18, stroke='currentColor', strokeWidth=1.75, fill='none', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p,i)=><path key={i} d={p}/>) : <path d={d}/>}
  </svg>
);
const ic = {
  calendar:'M8 2v3M16 2v3M3 8h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  library:['M4 19.5A2.5 2.5 0 0 1 6.5 17H20','M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'],
  archive:['M21 8H3M21 8a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1','M21 8l-1.5-5H4.5L3 8','M10 13h4'],
  gamepad:['M6 12h4M8 10v4M15 11h.01M18 11h.01','M21 8a9 9 0 0 0-18 0v5a9 9 0 0 0 18 0V8z'],
  file:['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z','M14 2v6h6','M16 13H8M16 17H8M10 9H8'],
  play:'M5 3l14 9-14 9V3z',
  download:['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4','M7 10l5 5 5-5','M12 15V3'],
  search:'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
  x:'M18 6L6 18M6 6l12 12',
  lock:['M18 11H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2z','M7 11V7a5 5 0 0 1 10 0v4'],
  upload:['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4','M17 8l-5-5-5 5','M12 3v12'],
  sun:['M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42','M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z'],
  moon:'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',
  volume:['M11 5L6 9H2v6h4l5 4V5z','M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07'],
  check:'M20 6L9 17l-5-5',
  trash:['M3 6h18','M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'],
  shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  cloud:['M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z'],
  logout:['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4','M16 17l5-5-5-5','M21 12H9'],
  refresh:['M23 4v6h-6','M1 20v-6h6','M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15'],
  speak:['M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z','M19 10v2a7 7 0 0 1-14 0v-2','M12 19v4','M8 23h8'],
  stopCirc:['M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z','M9 9h6v6H9z'],
};

const Logo = () => (
  <svg viewBox="0 0 80 96" width="38" height="46" style={{flexShrink:0}}>
    <path d="M4,4 L76,4 L76,58 C76,84 40,94 40,94 C40,94 4,84 4,58 Z" fill="#0a3d62" stroke="#5dade2" strokeWidth="3"/>
    <text x="40" y="28" fill="#85c1e9" fontSize="14" textAnchor="middle" fontFamily="Georgia,serif" letterSpacing="2">SRI</text>
    <text x="40" y="55" fill="white" fontSize="22" fontWeight="bold" textAnchor="middle" fontFamily="Georgia,serif" letterSpacing="-0.5">KDU</text>
    <line x1="22" y1="62" x2="22" y2="82" stroke="#5dade2" strokeWidth="1.5" opacity="0.7"/>
    <line x1="33" y1="62" x2="33" y2="88" stroke="#5dade2" strokeWidth="1.5" opacity="0.7"/>
    <line x1="47" y1="62" x2="47" y2="88" stroke="#5dade2" strokeWidth="1.5" opacity="0.7"/>
    <line x1="58" y1="62" x2="58" y2="82" stroke="#5dade2" strokeWidth="1.5" opacity="0.7"/>
  </svg>
);

const INIT_LESSONS = [
  {id:'l1',title:"This Week's Lesson",week:'Week 1',date:'Current',status:'current',summary:'Enable Admin Mode in the sidebar to upload and manage resources.',resourceIds:[]},
  {id:'l2',title:'Previous Lesson',week:'Week 0',date:'Past',status:'archived',summary:'Archived lesson materials.',resourceIds:[]},
];

const loadScript = (src) => new Promise((res) => {
  if (document.querySelector(`script[src="${src}"]`)) { res(); return; }
  const s = document.createElement('script'); s.src = src; s.onload = res; document.head.appendChild(s);
});
const loadGIS = () => loadScript('https://accounts.google.com/gsi/client');
const loadGAPI = () => new Promise(async (res) => {
  await loadScript('https://apis.google.com/js/api.js');
  window.gapi.load('client', res);
});
const initGAPIClient = async (token) => {
  await window.gapi.client.init({});
  window.gapi.client.setToken({access_token: token});
  if (!window.gapi.client.drive)
    await window.gapi.client.load('https://www.googleapis.com/discovery/v1/apis/drive/v3/rest');
};
const driveReq = (path, opts={}) => fetch(`https://www.googleapis.com/drive/v3/${path}`, {
  headers: {Authorization:`Bearer ${opts.token}`,'Content-Type':'application/json'}, ...opts,
});
const getOrCreateFolder = async (token) => {
  const r = await driveReq(`files?q=name='${FOLDER_NAME}'+and+mimeType='application/vnd.google-apps.folder'+and+trashed=false&fields=files(id)`, {token});
  const d = await r.json();
  if (d.files?.length) return d.files[0].id;
  const cr = await fetch('https://www.googleapis.com/drive/v3/files', {
    method:'POST', headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},
    body:JSON.stringify({name:FOLDER_NAME, mimeType:'application/vnd.google-apps.folder'}),
  });
  return (await cr.json()).id;
};
const listFolder = async (folderId, token) => {
  const r = await driveReq(`files?q='${folderId}'+in+parents+and+trashed=false&fields=files(id,name,mimeType,webContentLink,webViewLink,description)&pageSize=100`, {token});
  return (await r.json()).files || [];
};
const uploadFileToDrive = async (file, folderId, token) => {
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify({name:file.name, parents:[folderId]})], {type:'application/json'}));
  form.append('file', file);
  const r = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType', {
    method:'POST', headers:{Authorization:`Bearer ${token}`}, body:form,
  });
  return r.json();
};
const makePublic = async (fileId, token) => {
  await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}/permissions`, {
    method:'POST', headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},
    body:JSON.stringify({role:'reader', type:'anyone'}),
  });
};
const deleteDriveFile = async (fileId, token) => {
  await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
    method:'DELETE', headers:{Authorization:`Bearer ${token}`},
  });
};
const mimeToType = (mime, name) => {
  if (name?.toLowerCase().endsWith('.html')) return 'game';
  if (mime?.includes('pdf') || mime?.includes('image')) return 'worksheet';
  return 'worksheet';
};
const driveFileToResource = (f) => ({
  id:f.id, driveId:f.id,
  title:f.name.replace(/\.[^.]+$/,''),
  description:f.description || `Uploaded ${mimeToType(f.mimeType,f.name)==='game'?'interactive game':'worksheet'}`,
  type:mimeToType(f.mimeType,f.name),
  fileUrl:f.mimeType==='text/html'?`https://drive.google.com/file/d/${f.id}/preview`:(f.webContentLink||f.webViewLink),
  fileName:f.name,
});

const Toast = ({msg,type='success',dark}) => {
  const colors = {success:'#16a34a',error:'#ef4444',info:'#5dade2'};
  const icons = {success:ic.check,error:ic.x,info:ic.cloud};
  return (
    <div style={{position:'fixed',bottom:24,right:24,zIndex:9999,background:dark?'#1a2d45':'#0a3d62',color:'white',padding:'13px 20px',borderRadius:12,fontSize:14,fontWeight:500,display:'flex',alignItems:'center',gap:9,boxShadow:'0 8px 28px rgba(0,0,0,0.25)',animation:'tIn 0.3s ease',maxWidth:340}}>
      <Icon d={icons[type]||ic.check} size={15} stroke={colors[type]||'#16a34a'} strokeWidth={2.5}/>
      {msg}
      <style>{`@keyframes tIn{from{transform:translateY(12px);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
    </div>
  );
};

const PasswordModal = ({onClose,onSuccess,dark,fs}) => {
  const [pwd,setPwd]=useState(''); const [err,setErr]=useState('');
  const C=dark?{bg:'#0f1f33',text:'#e2e8f0',sub:'#94a3b8',border:'#1e3a5f',inp:'#1a2d45'}:{bg:'#fff',text:'#1e293b',sub:'#64748b',border:'#e2e8f0',inp:'#f8fafc'};
  const go=()=>{if(pwd==='wzhensem')onSuccess();else{setErr('Incorrect password.');setPwd('');}};
  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.65)',zIndex:2000,display:'flex',alignItems:'center',justifyContent:'center',padding:16,backdropFilter:'blur(4px)'}}>
      <div style={{background:C.bg,borderRadius:20,padding:36,maxWidth:380,width:'100%',border:`1px solid ${C.border}`,boxShadow:'0 24px 60px rgba(0,0,0,0.3)'}}>
        <div style={{textAlign:'center',marginBottom:24}}>
          <div style={{width:52,height:52,borderRadius:'50%',background:'#0a3d62',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px'}}>
            <Icon d={ic.lock} size={22} stroke="#85c1e9"/>
          </div>
          <h2 style={{margin:0,fontSize:fs+6,fontWeight:700,color:C.text,fontFamily:'Georgia,serif'}}>Admin Access</h2>
          <p style={{margin:'7px 0 0',fontSize:fs-1,color:C.sub}}>Enter password to manage resources</p>
        </div>
        <input type="password" value={pwd} onChange={e=>{setPwd(e.target.value);setErr('');}} onKeyDown={e=>e.key==='Enter'&&go()} placeholder="Password" autoFocus
          style={{width:'100%',padding:'12px 14px',borderRadius:10,border:`1.5px solid ${err?'#ef4444':C.border}`,background:C.inp,color:C.text,fontSize:fs,outline:'none',boxSizing:'border-box',marginBottom:8}}/>
        {err&&<p style={{color:'#ef4444',fontSize:fs-2,margin:'0 0 10px',fontWeight:500}}>{err}</p>}
        <div style={{display:'flex',gap:10,marginTop:14}}>
          <button onClick={onClose} style={{flex:1,padding:'11px',borderRadius:10,border:`1px solid ${C.border}`,background:'transparent',color:C.sub,fontSize:fs-1,fontWeight:500,cursor:'pointer'}}>Cancel</button>
          <button onClick={go} style={{flex:1,padding:'11px',borderRadius:10,border:'none',background:'#0a3d62',color:'white',fontSize:fs-1,fontWeight:600,cursor:'pointer'}}>Login</button>
        </div>
      </div>
    </div>
  );
};

const UploadModal = ({file,onClose,onSave,dark,fs,hasDrive}) => {
  const [title,setTitle]=useState(file?.name?.replace(/\.[^.]+$/,'')||'');
  const [type,setType]=useState(()=>file?.name?.toLowerCase().endsWith('.html')?'game':'worksheet');
  const [err,setErr]=useState('');
  const C=dark?{bg:'#0f1f33',text:'#e2e8f0',sub:'#94a3b8',border:'#1e3a5f',inp:'#1a2d45'}:{bg:'#fff',text:'#1e293b',sub:'#64748b',border:'#e2e8f0',inp:'#f8fafc'};
  const save=()=>{
    if(!title.trim()){setErr('Please enter a title.');return;}
    if(type==='game'&&!file.name.toLowerCase().endsWith('.html')){setErr('Games must be .html files.');return;}
    if(type==='worksheet'&&!file.type.includes('pdf')&&!file.type.includes('image')){setErr('Worksheets must be PDF or image files.');return;}
    onSave({title:title.trim(),type,file});
  };
  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.65)',zIndex:2000,display:'flex',alignItems:'center',justifyContent:'center',padding:16,backdropFilter:'blur(4px)'}}>
      <div style={{background:C.bg,borderRadius:20,padding:36,maxWidth:460,width:'100%',border:`1px solid ${C.border}`,boxShadow:'0 24px 60px rgba(0,0,0,0.3)'}}>
        <h2 style={{margin:'0 0 5px',fontSize:fs+5,fontWeight:700,color:C.text,fontFamily:'Georgia,serif'}}>Add Resource</h2>
        <p style={{margin:'0 0 18px',fontSize:fs-1,color:C.sub}}>Configure your file{hasDrive?' — will save to Google Drive':''}</p>
        {hasDrive&&<div style={{display:'flex',alignItems:'center',gap:8,padding:'9px 13px',borderRadius:9,background:dark?'rgba(22,163,74,0.1)':'#f0fdf4',border:`1px solid ${dark?'rgba(22,163,74,0.3)':'#bbf7d0'}`,marginBottom:14}}>
          <Icon d={ic.cloud} size={14} stroke="#16a34a"/>
          <span style={{fontSize:fs-2,color:'#16a34a',fontWeight:600}}>Saving to Drive / {FOLDER_NAME}</span>
        </div>}
        <div style={{padding:'9px 13px',borderRadius:9,background:C.inp,border:`1px solid ${C.border}`,marginBottom:14,display:'flex',alignItems:'center',gap:8}}>
          <Icon d={ic.file} size={14} stroke="#0a3d62"/>
          <span style={{fontSize:fs-2,color:C.sub,flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{file?.name}</span>
        </div>
        <label style={{display:'block',fontSize:fs-2,fontWeight:600,color:C.sub,marginBottom:5,textTransform:'uppercase',letterSpacing:'0.05em'}}>Title</label>
        <input value={title} onChange={e=>{setTitle(e.target.value);setErr('');}}
          style={{width:'100%',padding:'10px 13px',borderRadius:9,border:`1.5px solid ${err?'#ef4444':C.border}`,background:C.inp,color:C.text,fontSize:fs,outline:'none',boxSizing:'border-box',marginBottom:14}}/>
        <label style={{display:'block',fontSize:fs-2,fontWeight:600,color:C.sub,marginBottom:5,textTransform:'uppercase',letterSpacing:'0.05em'}}>Type</label>
        <select value={type} onChange={e=>{setType(e.target.value);setErr('');}}
          style={{width:'100%',padding:'10px 13px',borderRadius:9,border:`1.5px solid ${C.border}`,background:C.inp,color:C.text,fontSize:fs,outline:'none',boxSizing:'border-box',marginBottom:4,cursor:'pointer'}}>
          <option value="worksheet">Worksheet (PDF / Image)</option>
          <option value="game">Interactive Game (HTML)</option>
        </select>
        <p style={{fontSize:fs-3,color:C.sub,margin:'0 0 16px'}}>Worksheets: .pdf, .jpg, .png · Games: .html</p>
        {err&&<p style={{color:'#ef4444',fontSize:fs-2,margin:'0 0 14px',fontWeight:500,padding:'9px 13px',background:dark?'rgba(239,68,68,0.1)':'#fef2f2',borderRadius:8}}>{err}</p>}
        <div style={{display:'flex',gap:10}}>
          <button onClick={onClose} style={{flex:1,padding:'11px',borderRadius:10,border:`1px solid ${C.border}`,background:'transparent',color:C.sub,fontSize:fs-1,fontWeight:500,cursor:'pointer'}}>Cancel</button>
          <button onClick={save} style={{flex:1,padding:'11px',borderRadius:10,border:'none',background:'#0a3d62',color:'white',fontSize:fs-1,fontWeight:600,cursor:'pointer'}}>{hasDrive?'Upload to Drive':'Save Resource'}</button>
        </div>
      </div>
    </div>
  );
};

const GameModal = ({resource,onClose,dark}) => {
  const C=dark?{panel:'#0f1f33',text:'#e2e8f0',border:'#1e3a5f',top:'#0a1929'}:{panel:'#fff',text:'#1e293b',border:'#e2e8f0',top:'#f8fafc'};
  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.85)',zIndex:2000,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:16,backdropFilter:'blur(6px)'}}>
      <div style={{width:'100%',maxWidth:960,background:C.panel,borderRadius:20,overflow:'hidden',display:'flex',flexDirection:'column',height:'88vh',border:`1px solid ${C.border}`,boxShadow:'0 32px 80px rgba(0,0,0,0.4)'}}>
        <div style={{padding:'14px 20px',borderBottom:`1px solid ${C.border}`,display:'flex',alignItems:'center',justifyContent:'space-between',background:C.top}}>
          <div style={{display:'flex',alignItems:'center',gap:10}}>
            <div style={{width:32,height:32,borderRadius:8,background:'#0a3d62',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <Icon d={ic.gamepad} size={16} stroke="#85c1e9"/>
            </div>
            <span style={{fontWeight:700,fontSize:16,color:C.text,fontFamily:'Georgia,serif'}}>{resource.title}</span>
          </div>
          <button onClick={onClose} style={{width:32,height:32,borderRadius:8,border:`1px solid ${C.border}`,background:'transparent',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
            <Icon d={ic.x} size={15} stroke={dark?'#94a3b8':'#64748b'}/>
          </button>
        </div>
        <div style={{flex:1,position:'relative',background:dark?'#0a1929':'#f0f4f8'}}>
          {resource.fileUrl
            ?<iframe src={resource.fileUrl} style={{width:'100%',height:'100%',border:'none',position:'absolute',inset:0}} title={resource.title} sandbox="allow-scripts allow-same-origin allow-forms"/>
            :<div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',height:'100%',color:dark?'#64748b':'#94a3b8'}}>
              <Icon d={ic.gamepad} size={48} stroke="currentColor" strokeWidth={1}/>
              <p style={{marginTop:16}}>No game file found</p>
            </div>
          }
        </div>
      </div>
    </div>
  );
};

const ResourceCard = ({resource,dark,isAdmin,onAction,onDelete,onReadAloud,fs}) => {
  const isGame=resource.type==='game';
  const C=dark?{bg:'#0f1f33',text:'#e2e8f0',sub:'#94a3b8',border:'#1e3a5f'}:{bg:'#fff',text:'#1e293b',sub:'#64748b',border:'#e2e8f0'};
  const tagBg=isGame?(dark?'rgba(139,92,246,0.15)':'#f3f0ff'):(dark?'rgba(14,165,233,0.15)':'#f0f7ff');
  const tagC=isGame?(dark?'#a78bfa':'#7c3aed'):(dark?'#38bdf8':'#0369a1');
  return (
    <div style={{background:C.bg,borderRadius:16,border:`1px solid ${C.border}`,padding:20,display:'flex',flexDirection:'column',height:'100%',transition:'transform 0.15s,box-shadow 0.15s'}}
      onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow=dark?'0 8px 24px rgba(0,0,0,0.4)':'0 8px 24px rgba(0,0,0,0.08)';}}
      onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='';}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:14}}>
        <div style={{display:'flex',alignItems:'center',gap:5}}>
          <span style={{display:'inline-flex',alignItems:'center',gap:5,padding:'4px 10px',borderRadius:20,background:tagBg,color:tagC,fontSize:fs-3,fontWeight:600}}>
            <Icon d={isGame?ic.gamepad:ic.file} size={11} stroke={tagC} strokeWidth={2}/>
            {isGame?'Game':'Worksheet'}
          </span>
          {resource.driveId&&<span title="Saved on Google Drive" style={{display:'inline-flex',alignItems:'center',padding:'4px 7px',borderRadius:20,background:dark?'rgba(22,163,74,0.1)':'#f0fdf4'}}>
            <Icon d={ic.cloud} size={11} stroke="#16a34a"/>
          </span>}
        </div>
        <div style={{display:'flex',gap:5}}>
          <button onClick={()=>onReadAloud(resource)} title="Read aloud" style={{width:28,height:28,borderRadius:7,border:`1px solid ${C.border}`,background:'transparent',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
            <Icon d={ic.volume} size={13} stroke={C.sub} strokeWidth={2}/>
          </button>
          {isAdmin&&<button onClick={()=>onDelete(resource)} title="Delete" style={{width:28,height:28,borderRadius:7,border:'1px solid rgba(239,68,68,0.3)',background:'rgba(239,68,68,0.08)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
            <Icon d={ic.trash} size={13} stroke="#ef4444" strokeWidth={2}/>
          </button>}
        </div>
      </div>
      <h4 style={{margin:'0 0 6px',fontSize:fs+2,fontWeight:700,color:C.text,lineHeight:1.3,fontFamily:'Georgia,serif'}}>{resource.title}</h4>
      <p style={{margin:'0 0 18px',fontSize:fs-1,color:C.sub,flex:1,lineHeight:1.6}}>{resource.description}</p>
      <button onClick={()=>onAction(resource)}
        style={{width:'100%',padding:'10px',borderRadius:10,border:'none',background:isGame?'#0a3d62':(dark?'#1e3a5f':'#f1f5f9'),color:isGame?'#fff':(dark?'#e2e8f0':'#334155'),fontSize:fs-1,fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:7,transition:'opacity 0.15s'}}
        onMouseEnter={e=>e.currentTarget.style.opacity='0.85'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
        <Icon d={isGame?ic.play:ic.download} size={14} stroke={isGame?'#fff':(dark?'#e2e8f0':'#334155')} strokeWidth={2.5} fill={isGame?'#fff':'none'}/>
        {isGame?'Play Game':'Open / Download'}
      </button>
    </div>
  );
};

const DropZone = ({onFile,dark,fs}) => {
  const [drag,setDrag]=useState(false);
  const bdr=drag?(dark?'#5dade2':'#0a3d62'):(dark?'#1e3a5f':'#cbd5e1');
  const bg=drag?(dark?'rgba(10,61,98,0.3)':'rgba(10,61,98,0.05)'):(dark?'rgba(14,30,54,0.4)':'rgba(248,250,252,0.8)');
  return (
    <label style={{display:'block',padding:'24px',borderRadius:14,border:`2px dashed ${bdr}`,background:bg,textAlign:'center',cursor:'pointer',transition:'all 0.2s',marginBottom:22}}
      onDragOver={e=>{e.preventDefault();setDrag(true);}} onDragLeave={()=>setDrag(false)}
      onDrop={e=>{e.preventDefault();setDrag(false);if(e.dataTransfer.files[0])onFile(e.dataTransfer.files[0]);}}>
      <input type="file" accept=".pdf,image/*,.html" style={{display:'none'}} onChange={e=>{if(e.target.files[0])onFile(e.target.files[0]);e.target.value='';}}/>
      <Icon d={ic.upload} size={26} stroke={dark?'#5dade2':'#0a3d62'} strokeWidth={1.5}/>
      <p style={{margin:'9px 0 3px',fontSize:fs+1,fontWeight:600,color:dark?'#85c1e9':'#0a3d62'}}>{drag?'Drop file here':'Drag & drop or click to upload'}</p>
      <p style={{margin:0,fontSize:fs-3,color:dark?'#64748b':'#94a3b8'}}>PDF, image, or .html game files</p>
    </label>
  );
};

const Section = ({title,icon,items,dark,isAdmin,onAction,onDelete,onReadAloud,fs}) => {
  const C=dark?{text:'#e2e8f0',sub:'#94a3b8',eb:'rgba(255,255,255,0.03)',ebb:'#1e3a5f'}:{text:'#1e293b',sub:'#64748b',eb:'rgba(0,0,0,0.02)',ebb:'#e2e8f0'};
  return (
    <div style={{marginBottom:34}}>
      <div style={{display:'flex',alignItems:'center',gap:9,marginBottom:14}}>
        <Icon d={icon} size={16} stroke={dark?'#5dade2':'#0a3d62'} strokeWidth={2}/>
        <h3 style={{margin:0,fontSize:fs+3,fontWeight:700,color:C.text,fontFamily:'Georgia,serif'}}>{title}</h3>
        <span style={{marginLeft:'auto',fontSize:fs-3,color:C.sub,fontWeight:600,padding:'3px 9px',borderRadius:20,background:dark?'rgba(255,255,255,0.06)':'rgba(0,0,0,0.05)'}}>{items.length}</span>
      </div>
      {items.length>0
        ?<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:14}}>
          {items.map(r=><ResourceCard key={r.id} resource={r} dark={dark} isAdmin={isAdmin} onAction={onAction} onDelete={onDelete} onReadAloud={onReadAloud} fs={fs}/>)}
        </div>
        :<div style={{padding:'24px',borderRadius:14,border:`1.5px dashed ${C.ebb}`,background:C.eb,textAlign:'center'}}>
          <p style={{margin:0,fontSize:fs-1,color:C.sub}}>No {title.toLowerCase()} uploaded yet.</p>
        </div>
      }
    </div>
  );
};

const A11yBar = ({dark,setDark,fs,setFs,speaking,stopSpeaking,readPage,driveUser,driveLoading,onSignIn,onSignOut,isAdmin}) => {
  const bg=dark?'#0a1425':'#fff';
  const border=dark?'#1e3a5f':'#e8eef5';
  const text=dark?'#e2e8f0':'#1e293b';
  const sub=dark?'#64748b':'#94a3b8';
  const pill={display:'flex',alignItems:'center',gap:6,padding:'6px 12px',borderRadius:9,border:`1px solid ${border}`,background:'transparent',cursor:'pointer',fontSize:13,fontWeight:500,color:text,transition:'background 0.15s'};
  const iconBtn={width:30,height:30,borderRadius:8,border:`1px solid ${border}`,background:'transparent',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'};
  return (
    <div style={{background:bg,borderBottom:`1px solid ${border}`,padding:'7px 18px',display:'flex',alignItems:'center',gap:6,flexWrap:'wrap',flexShrink:0,zIndex:20}}>
      <div style={{display:'flex',alignItems:'center',gap:3,padding:'4px 10px',borderRadius:9,border:`1px solid ${border}`,background:dark?'rgba(255,255,255,0.03)':'rgba(0,0,0,0.02)'}}>
        <span style={{fontSize:10,fontWeight:700,color:sub,textTransform:'uppercase',letterSpacing:'0.07em',marginRight:4}}>Text size</span>
        <button onClick={()=>setFs(f=>Math.max(12,f-1))} style={{...iconBtn,width:26,height:26,border:'none'}}><span style={{fontSize:fs-2,fontWeight:700,color:text,lineHeight:1}}>A</span></button>
        <span style={{fontSize:12,fontWeight:700,color:text,minWidth:26,textAlign:'center'}}>{fs}</span>
        <button onClick={()=>setFs(f=>Math.min(22,f+1))} style={{...iconBtn,width:26,height:26,border:'none'}}><span style={{fontSize:fs+2,fontWeight:700,color:text,lineHeight:1}}>A</span></button>
      </div>
      <button onClick={()=>setDark(d=>!d)} style={pill}>
        <Icon d={dark?ic.sun:ic.moon} size={14} stroke={text}/>
        {dark?'Light Mode':'Dark Mode'}
      </button>
      <button onClick={speaking?stopSpeaking:readPage}
        style={{...pill,background:speaking?(dark?'rgba(239,68,68,0.12)':'#fef2f2'):'transparent',borderColor:speaking?'rgba(239,68,68,0.4)':border,color:speaking?'#ef4444':text}}>
        <Icon d={speaking?ic.stopCirc:ic.speak} size={14} stroke={speaking?'#ef4444':text}/>
        {speaking?'Stop Reading':'🔊 Read Aloud'}
      </button>
      <div style={{flex:1}}/>
      {isAdmin&&(driveLoading
        ?<div style={{display:'flex',alignItems:'center',gap:7,fontSize:13,color:sub}}>
          <div style={{width:13,height:13,borderRadius:'50%',border:'2px solid #0a3d62',borderTopColor:'transparent',animation:'spin 0.8s linear infinite'}}/>
          Connecting Drive…
        </div>
        :driveUser
        ?<div style={{display:'flex',alignItems:'center',gap:8}}>
          <div style={{display:'flex',alignItems:'center',gap:7,padding:'5px 12px',borderRadius:20,background:dark?'rgba(22,163,74,0.1)':'#f0fdf4',border:`1px solid ${dark?'rgba(22,163,74,0.3)':'#bbf7d0'}`}}>
            <Icon d={ic.cloud} size={13} stroke="#16a34a"/>
            <span style={{fontSize:12,fontWeight:600,color:'#16a34a'}}>Drive: {driveUser}</span>
          </div>
          <button onClick={onSignOut} style={{...iconBtn}}><Icon d={ic.logout} size={13} stroke={sub}/></button>
        </div>
        :<button onClick={onSignIn} style={{...pill,background:'#0a3d62',color:'white',border:'none',padding:'7px 16px',fontWeight:600}}>
          <Icon d={ic.cloud} size={14} stroke="white"/>Connect Google Drive
        </button>
      )}
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
};

const NavItem = ({icon,label,active,dark,onClick,fs}) => {
  const [h,setH]=useState(false);
  const ac=dark?'#5dade2':'#0a3d62'; const id=dark?'#64748b':'#64748b';
  return (
    <button onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{display:'flex',alignItems:'center',gap:10,padding:'10px 13px',borderRadius:10,border:'none',background:active?(dark?'rgba(93,173,226,0.15)':'rgba(10,61,98,0.09)'):h?(dark?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.04)'):'transparent',color:active?ac:id,fontSize:fs-1,fontWeight:active?600:500,cursor:'pointer',width:'100%',textAlign:'left',transition:'all 0.15s'}}>
      <Icon d={icon} size={15} stroke={active?ac:id} strokeWidth={active?2:1.75}/>
      {label}
      {active&&<div style={{marginLeft:'auto',width:5,height:5,borderRadius:'50%',background:ac}}/>}
    </button>
  );
};

export default function App() {
  const [tab,setTab]=useState('week');
  const [resources,setResources]=useState([]);
  const [lessons,setLessons]=useState(INIT_LESSONS);
  const [isAdmin,setIsAdmin]=useState(false);
  const [showPwd,setShowPwd]=useState(false);
  const [uploadFile,setUploadFile]=useState(null);
  const [playGame,setPlayGame]=useState(null);
  const [toast,setToast]=useState(null);
  const [search,setSearch]=useState('');
  const [dark,setDark]=useState(false);
  const [fs,setFs]=useState(14);
  const [speaking,setSpeaking]=useState(false);
  const [driveToken,setDriveToken]=useState(null);
  const [driveUser,setDriveUser]=useState(null);
  const [driveFolderId,setDriveFolderId]=useState(null);
  const [driveLoading,setDriveLoading]=useState(false);

  const tokenClientRef=useRef(null);
  const driveTokenRef=useRef(null);
  const driveFolderRef=useRef(null);

  const current=lessons.find(l=>l.status==='current');
  const archived=lessons.filter(l=>l.status==='archived');
  const notify=(msg,type='success')=>{setToast({msg,type});setTimeout(()=>setToast(null),3500);};

  const stopSpeaking=()=>{window.speechSynthesis?.cancel();setSpeaking(false);};
  const speak=useCallback((text)=>{
    if(!('speechSynthesis' in window)){notify('Text-to-speech not supported','error');return;}
    stopSpeaking();
    const u=new SpeechSynthesisUtterance(text);
    u.rate=0.9;u.onend=()=>setSpeaking(false);u.onerror=()=>setSpeaking(false);
    window.speechSynthesis.speak(u);setSpeaking(true);
  },[]);
  const readPage=()=>{
    const items=tab==='week'?(current?.resourceIds||[]).map(id=>resources.find(r=>r.id===id)).filter(Boolean):resources;
    if(!items.length){notify('No resources to read','info');return;}
    speak(items.map(r=>`${r.title}. ${r.description}`).join('. Next: '));
  };
  const speakCard=r=>speak(`${r.title}. ${r.description}`);

  const connectDrive=async()=>{
    setDriveLoading(true);
    try {
      await Promise.all([loadGIS(),loadGAPI()]);
      tokenClientRef.current=window.google.accounts.oauth2.initTokenClient({
        client_id:GAPI_CLIENT_ID, scope:DRIVE_SCOPE,
        callback:async(resp)=>{
          if(resp.error){
            if(resp.error==='interaction_required'||resp.error==='consent_required'){
              tokenClientRef.current.requestAccessToken({prompt:'consent',login_hint:ADMIN_GOOGLE_EMAIL});
              return;
            }
            setDriveLoading(false);return;
          }
          const token=resp.access_token;
          setDriveToken(token);
          driveTokenRef.current=token;
          await initGAPIClient(token);
          try {
            const ui=await(await fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:`Bearer ${token}`}})).json();
            setDriveUser(ui.email||ui.name||'Connected');
          }catch(_){}
          const fid=await getOrCreateFolder(token);
          setDriveFolderId(fid);
          driveFolderRef.current=fid;
          await syncFromDrive(fid,token);
          setDriveLoading(false);
          notify('Google Drive connected!');
        },
      });
      tokenClientRef.current.requestAccessToken({prompt:'',login_hint:ADMIN_GOOGLE_EMAIL});
    }catch(e){setDriveLoading(false);}
  };

  // ★ Auto-sync on page load so students see files without logging in
  useEffect(()=>{ connectDrive(); },[]);

  const disconnectDrive=()=>{
    if(driveTokenRef.current)window.google?.accounts?.oauth2?.revoke(driveTokenRef.current);
    setDriveToken(null);driveTokenRef.current=null;
    setDriveUser(null);
    setDriveFolderId(null);driveFolderRef.current=null;
    setResources([]);setLessons(INIT_LESSONS);
    notify('Disconnected from Google Drive');
  };

  const syncFromDrive=async(fid,token)=>{
    const useFid=fid||driveFolderRef.current||driveFolderId;
    const useToken=token||driveTokenRef.current||driveToken;
    try {
      const files=await listFolder(useFid,useToken);
      const mapped=files.map(driveFileToResource);
      setResources(mapped);
      setLessons(prev=>prev.map(l=>l.status==='current'?{...l,resourceIds:mapped.map(r=>r.id)}:l));
    }catch(e){}
  };

  const refreshDrive=async()=>{
    const token=driveTokenRef.current||driveToken;
    const fid=driveFolderRef.current||driveFolderId;
    if(!fid||!token){notify('Not connected to Drive','error');return;}
    setDriveLoading(true);await syncFromDrive(fid,token);setDriveLoading(false);
    notify('Synced from Google Drive');
  };

  const handleSave=async({title,type,file})=>{
    const token=driveTokenRef.current||driveToken;
    let fid=driveFolderRef.current||driveFolderId;
    if(token&&!fid){
      try{fid=await getOrCreateFolder(token);setDriveFolderId(fid);driveFolderRef.current=fid;}catch(e){}
    }
    if(token&&fid){
      setUploadFile(null);setDriveLoading(true);notify('Uploading to Drive…','info');
      try{
        const df=await uploadFileToDrive(file,fid,token);
        if(!df||!df.id){notify('Drive upload failed','error');return;}
        await makePublic(df.id,token);
        const fileUrl=type==='game'?`https://drive.google.com/file/d/${df.id}/preview`:`https://drive.google.com/uc?export=download&id=${df.id}`;
        const res={id:df.id,driveId:df.id,title,type,description:`Uploaded ${type==='game'?'interactive game':'worksheet'}`,fileUrl,fileName:file.name};
        setResources(p=>[...p,res]);
        if(tab==='week'&&current)setLessons(p=>p.map(l=>l.id===current.id?{...l,resourceIds:[...l.resourceIds,res.id]}:l));
        notify('Saved to Google Drive!');
      }catch(e){notify('Drive upload failed','error');}
      finally{setDriveLoading(false);}
    }else{
      const res={id:'r'+Date.now(),title,type,description:`Uploaded ${type==='game'?'interactive game':'worksheet'}`,fileUrl:URL.createObjectURL(file),fileName:file.name};
      setResources(p=>[...p,res]);
      if(tab==='week'&&current)setLessons(p=>p.map(l=>l.id===current.id?{...l,resourceIds:[...l.resourceIds,res.id]}:l));
      setUploadFile(null);notify('Resource saved locally (connect Drive to persist)');
    }
  };

  const handleDelete=useCallback(async(resource)=>{
    const token=driveTokenRef.current||driveToken;
    if(resource.driveId&&token){
      setDriveLoading(true);
      try{await deleteDriveFile(resource.driveId,token);notify('Deleted from Drive');}
      catch(e){notify('Drive delete failed','error');}
      finally{setDriveLoading(false);}
    }
    setResources(r=>r.filter(x=>x.id!==resource.id));
    setLessons(l=>l.map(x=>({...x,resourceIds:x.resourceIds.filter(i=>i!==resource.id)})));
  },[driveToken]);

  const handleAction=(resource)=>{
    if(resource.type==='game')setPlayGame(resource);
    else if(resource.fileUrl){window.open(resource.fileUrl,'_blank');notify(`Opening ${resource.title}`);}
    else notify('No file attached','error');
  };

  const handleAdminSuccess=()=>{
    setIsAdmin(true);setShowPwd(false);
    notify('Admin mode enabled!');
    connectDrive();
  };

  const bg=dark?'#070e1a':'#f4f7fc';
  const sidebarBg=dark?'#0a1425':'#fff';
  const text=dark?'#e2e8f0':'#1e293b';
  const sub=dark?'#64748b':'#64748b';
  const border=dark?'#1e3a5f':'#e8eef5';
  const heroGrad=dark?'linear-gradient(135deg,#0a3d62,#154360)':'linear-gradient(135deg,#0a3d62,#1a5276)';

  const resForIds=ids=>ids.map(id=>resources.find(r=>r.id===id)).filter(Boolean);
  const fSearch=arr=>!search?arr:arr.filter(r=>r.title.toLowerCase().includes(search.toLowerCase())||r.description?.toLowerCase().includes(search.toLowerCase()));
  const weekRes=fSearch(resForIds(current?.resourceIds||[]));
  const libRes=fSearch(resources);
  const archRes=fSearch(resForIds(archived.flatMap(l=>l.resourceIds)));
  const sProps={dark,isAdmin,onAction:handleAction,onDelete:handleDelete,onReadAloud:speakCard,fs};

  return (
    <div style={{display:'flex',flexDirection:'column',height:'100vh',fontFamily:'"Segoe UI",system-ui,sans-serif',background:bg,overflow:'hidden',transition:'background 0.3s'}}>
      <A11yBar dark={dark} setDark={setDark} fs={fs} setFs={setFs} speaking={speaking} stopSpeaking={stopSpeaking} readPage={readPage} driveUser={driveUser} driveLoading={driveLoading} onSignIn={connectDrive} onSignOut={disconnectDrive} isAdmin={isAdmin}/>
      <div style={{display:'flex',flex:1,overflow:'hidden'}}>
        <nav style={{width:228,background:sidebarBg,borderRight:`1px solid ${border}`,display:'flex',flexDirection:'column',flexShrink:0,transition:'background 0.3s',zIndex:10}}>
          <div style={{padding:'16px 14px',borderBottom:`1px solid ${border}`,display:'flex',alignItems:'center',gap:10}}>
            <Logo/>
            <div>
              <div style={{fontSize:11,fontWeight:700,color:dark?'#5dade2':'#0a3d62',fontFamily:'Georgia,serif',lineHeight:1.3}}>Sri KDU International</div>
              <div style={{fontSize:10,color:sub,marginTop:2,fontWeight:500}}>School Klang</div>
              <div style={{display:'inline-flex',marginTop:4,padding:'1px 7px',borderRadius:20,background:dark?'rgba(93,173,226,0.15)':'rgba(10,61,98,0.08)',fontSize:9,fontWeight:700,color:dark?'#5dade2':'#0a3d62',letterSpacing:'0.05em'}}>CHEETAH CLASS</div>
            </div>
          </div>
          <div style={{padding:'10px 8px',flex:1}}>
            <p style={{fontSize:9,fontWeight:700,color:sub,letterSpacing:'0.08em',textTransform:'uppercase',padding:'0 8px',marginBottom:5}}>Navigation</p>
            <NavItem icon={ic.calendar} label="This Week" active={tab==='week'} dark={dark} onClick={()=>setTab('week')} fs={fs}/>
            <NavItem icon={ic.library} label="Resource Library" active={tab==='library'} dark={dark} onClick={()=>setTab('library')} fs={fs}/>
            <NavItem icon={ic.archive} label="Past Archives" active={tab==='archive'} dark={dark} onClick={()=>setTab('archive')} fs={fs}/>
          </div>
          <div style={{padding:'10px 8px',borderTop:`1px solid ${border}`}}>
            {isAdmin&&(driveTokenRef.current||driveToken)&&(
              <button onClick={refreshDrive} style={{width:'100%',marginBottom:9,padding:'8px',borderRadius:9,border:`1px solid ${border}`,background:'transparent',color:sub,fontSize:fs-2,fontWeight:500,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}>
                <Icon d={ic.refresh} size={13} stroke={sub}/>Sync from Drive
              </button>
            )}
            <div style={{padding:'11px 12px',borderRadius:12,border:`1px solid ${border}`,background:dark?'rgba(255,255,255,0.03)':'rgba(0,0,0,0.02)'}}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:4}}>
                <div style={{display:'flex',alignItems:'center',gap:6}}>
                  <Icon d={ic.shield} size={12} stroke={isAdmin?'#0a3d62':'#94a3b8'} strokeWidth={2}/>
                  <span style={{fontSize:fs-1,fontWeight:600,color:text}}>Admin Mode</span>
                </div>
                <button onClick={()=>isAdmin?(setIsAdmin(false),notify('Admin mode off')):setShowPwd(true)}
                  style={{width:36,height:19,borderRadius:20,border:'none',background:isAdmin?'#0a3d62':'#cbd5e1',cursor:'pointer',position:'relative',transition:'background 0.2s'}}>
                  <span style={{position:'absolute',top:2,width:15,height:15,borderRadius:'50%',background:'white',transition:'left 0.2s',left:isAdmin?19:2,boxShadow:'0 1px 3px rgba(0,0,0,0.2)'}}/>
                </button>
              </div>
              <p style={{margin:0,fontSize:fs-3,color:sub}}>{isAdmin?'Upload & delete enabled':'Toggle to manage content'}</p>
            </div>
          </div>
        </nav>
        <main style={{flex:1,overflowY:'auto',background:bg,transition:'background 0.3s'}}>
          <div style={{padding:'22px 26px',fontSize:fs}}>
            {tab==='week'&&(
              <div style={{maxWidth:1000,margin:'0 auto'}}>
                <div style={{background:heroGrad,borderRadius:20,padding:'26px 30px',marginBottom:22,position:'relative',overflow:'hidden',color:'white'}}>
                  <div style={{position:'absolute',top:-40,right:-40,width:200,height:200,borderRadius:'50%',background:'rgba(255,255,255,0.05)'}}/>
                  <div style={{position:'relative',zIndex:1}}>
                    <div style={{display:'inline-flex',alignItems:'center',gap:7,padding:'4px 11px',borderRadius:20,background:'rgba(255,255,255,0.15)',fontSize:fs-2,fontWeight:600,marginBottom:11}}>
                      <Icon d={ic.calendar} size={12} stroke="white" strokeWidth={2}/>{current?.week} · {current?.date}
                    </div>
                    <h1 style={{margin:'0 0 8px',fontSize:fs+12,fontWeight:700,fontFamily:'Georgia,serif'}}>{current?.title}</h1>
                    <p style={{margin:0,fontSize:fs,opacity:0.85,maxWidth:560,lineHeight:1.7}}>{current?.summary}</p>
                  </div>
                </div>
                <div style={{position:'relative',marginBottom:18}}>
                  <Icon d={ic.search} size={15} stroke={sub} style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',pointerEvents:'none'}}/>
                  <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search resources…"
                    style={{width:'100%',padding:'9px 13px 9px 35px',borderRadius:9,border:`1px solid ${border}`,background:sidebarBg,color:text,fontSize:fs-1,outline:'none',boxSizing:'border-box'}}/>
                </div>
                {isAdmin&&<DropZone onFile={setUploadFile} dark={dark} fs={fs}/>}
                <Section title="Interactive Games" icon={ic.gamepad} items={weekRes.filter(r=>r.type==='game')} {...sProps}/>
                <Section title="Worksheets" icon={ic.file} items={weekRes.filter(r=>r.type==='worksheet')} {...sProps}/>
              </div>
            )}
            {tab==='library'&&(
              <div style={{maxWidth:1080,margin:'0 auto'}}>
                <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:18,gap:12,flexWrap:'wrap'}}>
                  <div>
                    <h2 style={{margin:'0 0 4px',fontSize:fs+10,fontWeight:700,color:text,fontFamily:'Georgia,serif'}}>Resource Library</h2>
                    <p style={{margin:0,fontSize:fs-1,color:sub}}>{resources.length} resources{driveUser?` · synced from Drive`:''}</p>
                  </div>
                  <div style={{position:'relative'}}>
                    <Icon d={ic.search} size={15} stroke={sub} style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',pointerEvents:'none'}}/>
                    <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…"
                      style={{padding:'9px 13px 9px 35px',borderRadius:9,border:`1px solid ${border}`,background:sidebarBg,color:text,fontSize:fs-1,outline:'none',width:200}}/>
                  </div>
                </div>
                {isAdmin&&<DropZone onFile={setUploadFile} dark={dark} fs={fs}/>}
                <Section title="Interactive Games" icon={ic.gamepad} items={libRes.filter(r=>r.type==='game')} {...sProps}/>
                <Section title="Worksheets" icon={ic.file} items={libRes.filter(r=>r.type==='worksheet')} {...sProps}/>
              </div>
            )}
            {tab==='archive'&&(
              <div style={{maxWidth:1000,margin:'0 auto'}}>
                <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:18,gap:12,flexWrap:'wrap'}}>
                  <div>
                    <h2 style={{margin:'0 0 4px',fontSize:fs+10,fontWeight:700,color:text,fontFamily:'Georgia,serif'}}>Lesson Archive</h2>
                    <p style={{margin:0,fontSize:fs-1,color:sub}}>Past lesson materials</p>
                  </div>
                  <div style={{position:'relative'}}>
                    <Icon d={ic.search} size={15} stroke={sub} style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',pointerEvents:'none'}}/>
                    <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…"
                      style={{padding:'9px 13px 9px 35px',borderRadius:9,border:`1px solid ${border}`,background:sidebarBg,color:text,fontSize:fs-1,outline:'none',width:200}}/>
                  </div>
                </div>
                {isAdmin&&<DropZone onFile={setUploadFile} dark={dark} fs={fs}/>}
                <Section title="Interactive Games" icon={ic.gamepad} items={archRes.filter(r=>r.type==='game')} {...sProps}/>
                <Section title="Worksheets" icon={ic.file} items={archRes.filter(r=>r.type==='worksheet')} {...sProps}/>
              </div>
            )}
          </div>
        </main>
      </div>
      {toast&&<Toast msg={toast.msg} type={toast.type} dark={dark}/>}
      {showPwd&&<PasswordModal dark={dark} fs={fs} onClose={()=>setShowPwd(false)} onSuccess={handleAdminSuccess}/>}
      {uploadFile&&<UploadModal dark={dark} fs={fs} file={uploadFile} onClose={()=>setUploadFile(null)} onSave={handleSave} hasDrive={!!driveToken}/>}
      {playGame&&<GameModal dark={dark} resource={playGame} onClose={()=>setPlayGame(null)}/>}
      {driveLoading&&(
        <div style={{position:'fixed',bottom:24,left:'50%',transform:'translateX(-50%)',zIndex:9998,background:dark?'#1e3a5f':'#0a3d62',color:'white',padding:'11px 18px',borderRadius:12,display:'flex',alignItems:'center',gap:9,boxShadow:'0 8px 28px rgba(0,0,0,0.25)',fontSize:13,fontWeight:500,whiteSpace:'nowrap'}}>
          <div style={{width:13,height:13,borderRadius:'50%',border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'white',animation:'spin 0.8s linear infinite'}}/>
          Working with Google Drive…
        </div>
      )}
    </div>
  );
}