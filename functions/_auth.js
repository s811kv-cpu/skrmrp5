const encoder=new TextEncoder();
export function json(data,status=200,headers={}){return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8',...headers}})}
export async function readJson(request){try{return await request.json()}catch{return {}}}
function hex(bytes){return [...bytes].map(b=>b.toString(16).padStart(2,'0')).join('')}
function bytes(hexString){const out=new Uint8Array(hexString.length/2);for(let i=0;i<out.length;i++)out[i]=parseInt(hexString.slice(i*2,i*2+2),16);return out}
export function randomHex(size=32){const out=new Uint8Array(size);crypto.getRandomValues(out);return hex(out)}
export async function hashPassword(password,salt){const key=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:bytes(salt),iterations:100000,hash:'SHA-256'},key,256);return hex(new Uint8Array(bits))}
export function cookies(request){const h=request.headers.get('Cookie')||'';return Object.fromEntries(h.split(';').filter(Boolean).map(part=>{const i=part.indexOf('=');return [part.slice(0,i).trim(),decodeURIComponent(part.slice(i+1).trim())]}))}
export function setCookie(token){return `sk_session=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000`}
export function clearCookie(){return 'sk_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'}
export async function currentUser(request,env){const token=cookies(request).sk_session;if(!token)return null;return await env.DB.prepare(`SELECT u.id,u.character_name AS characterName,u.game_id AS gameId,u.faction,u.username,u.role,u.created_at AS createdAt FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=? AND s.expires_at>?`).bind(token,Date.now()).first()}
export function publicUser(u){return u?{id:u.id,characterName:u.characterName||u.character_name,gameId:u.gameId||u.game_id,faction:u.faction,username:u.username,role:u.role,createdAt:u.createdAt||u.created_at}:null}
