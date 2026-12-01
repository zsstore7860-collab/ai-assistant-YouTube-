import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const ideas = ['GTA VI: 5 details you may have missed', 'GTA gameplay tips for beginners', 'GTA VI vs GTA V: what could change?', '3 surprising facts about open-world games'];
function App() {
  const [topic, setTopic] = useState(ideas[0]);
  const [script, setScript] = useState('');
  const [kind, setKind] = useState('Shorts');
  const [status, setStatus] = useState('');
  function generate() {
    setScript(`Assalam-o-alaikum gamers! Welcome back. Aaj ${topic} ke baare mein baat karte hain.\n\nSab se pehle, video ko end tak dekhein kyun ke last point interesting hai.\n\n[Add verified gameplay footage and your own commentary here.]\n\nAgar video pasand aaye to like, subscribe aur comment zaroor karein. See you in the next video!`);
  }
  function speak() { if (!script) return setStatus('Pehle script generate karein.'); if (!('speechSynthesis' in window)) return setStatus('Is browser mein voice preview supported nahi.'); const u = new SpeechSynthesisUtterance(script); u.lang = 'ur-PK'; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); setStatus('Voice preview playing (device voices may vary).'); }
  return <main><header><div className="logo">CP</div><div><h1>CreatorPilot</h1><p>AI YouTube Manager</p></div></header><section className="hero"><span className="pill">YOUR CREATOR WORKSPACE</span><h2>Plan. Create. Grow.</h2><p>Urdu + English video planning for your YouTube channel.</p></section><section className="panel"><h2>Video Script Generator</h2><label>Video type</label><select value={kind} onChange={e=>setKind(e.target.value)}><option>Shorts</option><option>Long video</option></select><label>Video topic</label><select value={topic} onChange={e=>setTopic(e.target.value)}>{ideas.map(x=><option key={x}>{x}</option>)}</select><button onClick={generate}>Generate free script</button><label>Your script</label><textarea value={script} onChange={e=>setScript(e.target.value)} placeholder="Your video script will appear here..."/><div className="actions"><button className="secondary" onClick={speak}>▶ Voice preview</button><button className="secondary" onClick={()=>{navigator.clipboard?.writeText(script);setStatus('Script copied if clipboard permission is available.')}}>Copy script</button></div>{status && <p className="status">{status}</p>}</section><section className="panel"><h2>Upload to YouTube</h2><p>Connect the backend and configure Google OAuth before uploading. Start with a private test upload.</p><button className="secondary" onClick={()=>setStatus('YouTube OAuth setup is required. See README.md.')}>Connection instructions</button></section><footer>CreatorPilot starter app · Original content only · Verify news and claims before publishing.</footer></main>}

createRoot(document.getElementById('root')).render(<App/>);
