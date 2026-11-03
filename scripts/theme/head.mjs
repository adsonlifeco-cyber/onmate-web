// Markup every page carries at the end of <head>: the theme switcher styles, the boot snippet and the switcher script.
// The boot snippet runs before first paint. When a non-default theme is stored it sets html[data-theme] and puts
// /themes/<theme>/<same file>.css right after every local stylesheet link of the page (render-blocking, so there is no flash).
// Some pages carry extra <link rel=stylesheet> inside <body>; a MutationObserver gives those their themed twin too
// (the twin always sits directly after the original, which keeps the cascade order of the default theme).
export const THEME_VERSION = '3';
// Inner pages also carry the Nebula sky/scenes (home and /hanh-trinh/ skip them inside nebula.js).
export const NEBULA_VERSION = '6';
// The site chrome (footer, top bar, "Dịch vụ" menu colours) is styled by dist/site-footer.css, loaded last so it wins over every page sheet.
export const FOOTER_VERSION = '19';
// Floating contact actions are generated from the shared company/channel data.
export const FLOAT_VERSION = '4';

const BOOT = String.raw`(function(d){var t;try{t=localStorage.getItem('onmate-theme')}catch(e){}if(t!=='ice'&&t!=='aurora'&&t!=='ocean')return;var h=d.documentElement,n=0,wait=true,ls=d.querySelectorAll('link[rel=stylesheet]'),i,k,m;h.setAttribute('data-theme',t);h.style.visibility='hidden';function ok(){if(--n<1){wait=false;h.style.visibility=''}}function mk(u,after){k=d.createElement('link');k.rel='stylesheet';k.href=u;k.setAttribute('data-th',t);k.setAttribute('blocking','render');if(wait){n++;k.onload=k.onerror=ok}if(after&&after.parentNode)after.parentNode.insertBefore(k,after.nextSibling);else d.head.appendChild(k)}function twin(l){var u=l.getAttribute('href');if(l.thd)return;l.thd=1;if(u&&u.charAt(0)==='/'&&u.indexOf('/themes/')!==0&&u.indexOf('/theme-ui')!==0)mk(u.replace(/^\/([^?]+)(\?.*)?$/,'/themes/'+t+'/$1$2'),l)}for(i=0;i<ls.length;i++)twin(ls[i]);mk('/themes/'+t+'/_fix.css');if(window.MutationObserver){m=new MutationObserver(function(rs){rs.forEach(function(r){[].forEach.call(r.addedNodes,function(x){if(x.nodeType!==1)return;if(x.nodeName==='LINK'){if(/stylesheet/i.test(x.rel)&&!x.hasAttribute('data-th'))twin(x)}else if(x.querySelectorAll)[].forEach.call(x.querySelectorAll('link[rel=stylesheet]'),function(l){if(!l.hasAttribute('data-th'))twin(l)})})})});m.observe(h,{childList:true,subtree:true});addEventListener('load',function(){m.disconnect()})}setTimeout(function(){wait=false;h.style.visibility=''},2500)})(document)`;

export const THEME_HEAD = `<link rel="stylesheet" href="/nebula.css?v=${NEBULA_VERSION}"><link rel="stylesheet" href="/site-footer.css?v=${FOOTER_VERSION}"><link rel="stylesheet" href="/theme-ui.css?v=${THEME_VERSION}"><script data-theme-boot>${BOOT}</script><script defer src="/theme.js?v=${THEME_VERSION}"></script><script defer src="/nebula.js?v=${NEBULA_VERSION}"></script><script defer src="/float-contact.js?v=${FLOAT_VERSION}"></script>`;
