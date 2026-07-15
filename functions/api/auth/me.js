import {json,currentUser,publicUser} from '../../_auth.js';
export async function onRequestGet({request,env}){const u=await currentUser(request,env);return u?json({user:publicUser(u)}):json({error:'Не авторизован.'},401)}
