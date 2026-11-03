export async function adminMiddleware({request,env,next}){
 const url=new URL(request.url);
 const canonical=new URL(env.CMS_PUBLIC_ORIGIN||'https://onmate.vn').origin;
 const headers={'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'};
 if(url.origin!==canonical)return new Response(null,{status:302,headers:{...headers,Location:canonical+url.pathname+url.search}});
 const upstream=await next();const response=new Response(upstream.body,upstream);
 for(const [name,value] of Object.entries(headers))response.headers.set(name,value);
 return response;
}
