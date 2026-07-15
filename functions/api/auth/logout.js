import {json,cookies,clearCookie} from '../../_auth.js';
export async function onRequestPost({request,env}){const token=cookies(request).sk_session;if(token)await env.DB.prepare('DELETE FROM sessions WHERE token=?').bind(token).run();return json({ok:true},200,{'Set-Cookie':clearCookie()})}
