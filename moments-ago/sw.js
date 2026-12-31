const VERSION = '171e4d2da7cd';
const FILES = {
  "": "sha256-Y9E/72E4obhIDPTQvpajnjOpb8Vjb/g4fZonhMa1dHQ=",
  "icon-180.png": "sha256-8PCbPCC6NOkA2Ze2Mfr/Qz7gO+gfjJe155WG9yw/HV0=",
  "icon-192.png": "sha256-Tp0kmCSVMysan8r7ymiz2bXzktak4KxtbKgzB/UcwiI=",
  "icon-512.png": "sha256-KsHCI1Tv+1LBsH6V6s08xj3KTwq4CpS3wcO55Kq+xR8=",
  "icon-maskable-512.png": "sha256-nENfnhDZp07IxYXouYD0gkE7on0B6k7o+BdpgzT0/OQ=",
  "icon.svg": "sha256-7TqNw6RbA+DgcK1SPLVvlg0GpAaEfY3AStedKKkDotY=",
  "manifest.json": "sha256-95caKdiTroHgqjvDBcH9O1OInBKW8t7tFTmldCiwuxg="
};
const HERE=new URL("./",self.location).href,OURS=`moments-ago ${HERE} `,CACHE=OURS+VERSION,PATIENCE=4e3;async function keepGame(){try{const e=await caches.open(CACHE);await Promise.all(Object.entries(FILES).map(async([a,c])=>{const t=await fetch(HERE+a,{cache:"no-cache",integrity:c});if(!t.ok)throw new Error(`${t.status} for ${a||"the game"}`);await e.put(HERE+a,t)}))}catch(e){throw await caches.delete(CACHE),e}}async function forgetOlderGames(){const e=await caches.keys();await Promise.all(e.filter(a=>a.startsWith(OURS)&&a!==CACHE).map(a=>caches.delete(a)))}const keptCopy=async e=>(await caches.open(CACHE)).match(e);async function newestOrKept(e,a){let c;try{const t=await fetch(e,{cache:"no-cache",redirect:"manual",signal:AbortSignal.timeout(PATIENCE)});if(t.type==="opaqueredirect"||(await t.clone().arrayBuffer(),t.ok))return t;c=t}catch{}return await keptCopy(a).catch(()=>null)??c??fetch(e,{redirect:"manual"})}self.addEventListener("install",e=>{self.skipWaiting(),e.waitUntil(keepGame())}),self.addEventListener("activate",e=>e.waitUntil(forgetOlderGames())),self.addEventListener("fetch",e=>{const{url:a,method:c}=e.request,t=a.replace(/[?#].*/s,"").replace(/\/index\.html$/,"/");c==="GET"&&t.startsWith(HERE)&&Object.hasOwn(FILES,t.slice(HERE.length))&&e.respondWith(newestOrKept(a,t))});