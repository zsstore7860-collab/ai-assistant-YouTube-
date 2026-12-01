import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { google } from 'googleapis';
import OpenAI from 'openai';
import fs from 'node:fs';
import path from 'node:path';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json({ limit: '20mb' }));
const port = process.env.PORT || 8787;
let oauthTokens = null; // Demo only: lost on restart; do not use as-is for a public service.
const oauth = () => new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET, process.env.GOOGLE_REDIRECT_URI);
app.get('/api/health', (_req,res)=>res.json({ok:true,service:'CreatorPilot API'}));
app.post('/api/script', async (req,res)=>{
  const { topic, format='Shorts' } = req.body || {};
  if (!topic) return res.status(400).json({error:'topic is required'});
  if (!process.env.OPENAI_API_KEY) return res.json({script:`Assalam-o-alaikum gamers! Aaj hum ${topic} par baat karenge. Apni original commentary aur verified footage add karein. Video pasand aaye to like aur subscribe karein!`});
  try { const ai = new OpenAI({apiKey:process.env.OPENAI_API_KEY}); const r=await ai.chat.completions.create({model:'gpt-4o-mini',messages:[{role:'system',content:'Write original, factual-safe YouTube scripts in natural Pakistani Urdu mixed with English. Do not invent news or facts; flag claims requiring verification.'},{role:'user',content:`Create a ${format} script about: ${topic}`} ]}); res.json({script:r.choices[0]?.message?.content||''}); }
  catch(e){res.status(500).json({error:'Script generation failed',detail:e.message});}
});
app.get('/api/youtube/auth', (_req,res)=>{
  if(!process.env.GOOGLE_CLIENT_ID||!process.env.GOOGLE_CLIENT_SECRET||!process.env.GOOGLE_REDIRECT_URI) return res.status(400).send('Configure Google OAuth environment variables first.');
  const url=oauth().generateAuthUrl({access_type:'offline',scope:['https://www.googleapis.com/auth/youtube.upload'],prompt:'consent'});res.redirect(url);
});
app.get('/api/youtube/callback',async(req,res)=>{try{const {tokens}=await oauth().getToken(String(req.query.code||''));oauthTokens=tokens;res.send('YouTube connected for this server session. You may close this page.');}catch(e){res.status(500).send('OAuth failed: '+e.message);}});
app.post('/api/youtube/upload',async(req,res)=>{
  if(!oauthTokens)return res.status(401).json({error:'Connect YouTube first at /api/youtube/auth'});
  const {filePath,title,description='',tags=[]}=req.body||{};
  if(!filePath||!fs.existsSync(filePath))return res.status(400).json({error:'Provide an existing server-side video filePath.'});
  try{const auth=oauth();auth.setCredentials(oauthTokens);const yt=google.youtube({version:'v3',auth});const result=await yt.videos.insert({part:['snippet','status'],requestBody:{snippet:{title,description,tags},status:{privacyStatus:'private'}},media:{body:fs.createReadStream(path.resolve(filePath))}});res.json({id:result.data.id,privacyStatus:'private'});}catch(e){res.status(500).json({error:'Upload failed',detail:e.message});}
});
app.listen(port,()=>console.log(`CreatorPilot API listening on ${port}`));
