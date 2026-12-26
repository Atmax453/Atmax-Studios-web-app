/* stand-ins for older phones: only loaded when something is missing. Written in plain old JavaScript on purpose. */
(function(w){
  if(w.CSS&&!CSS.supports("padding-top","env(safe-area-inset-top)")) ["top","right","bottom","left"].forEach(function(k){ var h=document.documentElement; if(!h.style.getPropertyValue("--safe-area-inset-"+k)) h.style.setProperty("--safe-area-inset-"+k,"0px"); });
  if(typeof globalThis==="undefined") w.globalThis=w;
  function def(o,k,f){ if(o&&!o[k]) Object.defineProperty(o,k,{value:f,writable:true,configurable:true}); }
  function rc(){ while(this.firstChild) this.removeChild(this.firstChild); if(arguments.length) this.append.apply(this,arguments); }
  [w.Element,w.Document,w.DocumentFragment].forEach(function(c){ if(c) def(c.prototype,"replaceChildren",rc); });
  if(w.crypto&&!w.crypto.randomUUID) try{ def(w.crypto,"randomUUID",function(){ var b=w.crypto.getRandomValues(new Uint8Array(16)),h="",i; b[6]=b[6]&15|64; b[8]=b[8]&63|128; for(i=0;i<16;i++) h+=(i===4||i===6||i===8||i===10?"-":"")+(b[i]+256).toString(16).slice(1); return h; }); }catch(e){}
  def(Array.prototype,"flat",function(d){ d=d===undefined?1:d; return this.reduce(function(a,x){ return a.concat(Array.isArray(x)&&d>0?x.flat(d-1):[x]); },[]); });
  def(Array.prototype,"flatMap",function(f,t){ return this.map(f,t).flat(); });
  def(Array.prototype,"at",function(i){ i=Math.trunc(i)||0; return this[i<0?this.length+i:i]; });
  def(Object,"fromEntries",function(l){ var o={}; Array.from(l).forEach(function(e){ o[e[0]]=e[1]; }); return o; });
  def(String.prototype,"replaceAll",function(a,b){ return a instanceof RegExp?this.replace(a,b):this.split(a).join(typeof b==="function"?b(a):b); });
  def(String.prototype,"matchAll",function(r){ var g=new RegExp(r.source,r.flags),s=String(this),o=[],m; while((m=g.exec(s))){ o.push(m); if(m[0]==="") g.lastIndex++; } return o[Symbol.iterator](); });
  def(String.prototype,"trimEnd",function(){ return this.replace(/\s+$/,""); }); def(String.prototype,"trimStart",function(){ return this.replace(/^\s+/,""); });
  def(Promise.prototype,"finally",function(f){ return this.then(function(v){ return Promise.resolve(f()).then(function(){ return v; }); },function(e){ return Promise.resolve(f()).then(function(){ throw e; }); }); });
  def(Promise,"allSettled",function(l){ return Promise.all(Array.from(l).map(function(p){ return Promise.resolve(p).then(function(v){ return {status:"fulfilled",value:v}; },function(e){ return {status:"rejected",reason:e}; }); })); });
  if(!w.queueMicrotask) w.queueMicrotask=function(f){ Promise.resolve().then(f); };
  if(!w.AbortController) w.AbortController=function(){ this.signal=undefined; this.abort=function(){}; };
  if(!w.ResizeObserver) w.ResizeObserver=function(f){ var on=function(){ f([]); }; this.observe=function(){ w.addEventListener("resize",on); setTimeout(on,0); }; this.disconnect=this.unobserve=function(){ w.removeEventListener("resize",on); }; };
  if(w.Blob){ def(Blob.prototype,"arrayBuffer",function(){ return new Response(this).arrayBuffer(); }); def(Blob.prototype,"text",function(){ return new Response(this).text(); }); }
})(window);
