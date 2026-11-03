import {authorize} from '../_lib/oauth.js';
export const onRequestGet=({request,env})=>authorize(request,env);
