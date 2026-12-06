let i=-1,sh=0,store=(()=>{try{return JSON.parse(localStorage.getItem("hg-urls")||"{}")}catch(e){return{}}})();
const $=s=>document.querySelector(s),extra={};
function saveU(k,v){store[k]=v;try{localStorage.setItem("hg-urls",JSON.stringify(store))}catch(e){}}
function nav(){let h='<button class="nav'+(i<0?' on':'')+'" style="--p:#374151" onclick="show(-1)"><b>★</b>Portafolio</button>',last='';
 T.forEach((t,k)=>{if(t.p!=last){h+='<div class="pill">'+P[t.p][0]+'</div>';last=t.p}h+='<button class="nav'+(k==i?' on':'')+'" style="--p:'+P[t.p][1]+'" onclick="show('+k+')"><b>'+(k+1)+'</b>'+t.n+'</button>'});$('#nav').innerHTML=h}
function show(k){i=k;sh=0;nav();render();$('#st').scrollTop=0}
function go(d){show(Math.max(-1,Math.min(T.length-1,i+d)))}
function lb(src){const l=$('#lb');l.firstElementChild.src=src;l.style.display='grid'}
function render(){const st=$('#st');$('#cnt').textContent=i<0?'Portafolio':'Herramienta '+(i+1)+' de '+T.length;$('#pg').style.width=((i+1)/T.length*100)+'%';
 st.style.animation='none';st.offsetHeight;st.style.animation='';
 if(i<0){let h='<span class="tag" style="--p:#374151">Portafolio de soluciones</span><h2>Ocho herramientas, tres pilares</h2><p class="lead">Ecosistema digital para transformar Gestión Humana. Selecciona una herramienta o avanza con las flechas del teclado.</p>';
  Object.keys(P).forEach(p=>{h+='<div class="pill" style="margin-left:0">'+P[p][0]+'</div><div class="grid">';T.forEach((t,k)=>{if(t.p==p)h+='<div class="mini"><button class="nav" style="--p:'+P[p][1]+'" onclick="show('+k+')"><b>'+(k+1)+'</b><span><strong>'+t.n+'</strong><br><small style="color:var(--mu)">'+(t.pc?'−'+t.pc+'% de tiempo':'Vista única')+'</small></span></button></div>'});h+='</div>'});
  st.innerHTML=h;return}
 const t=T[i],c=P[t.p][1],u=store[t.n]||t.url||'';
 let h='<span class="tag" style="--p:'+c+'">'+P[t.p][0]+'</span><h2>'+t.n+'</h2><p class="lead">'+t.d+'</p>';
 h+='<div class="grid" style="--p:'+c+';margin-bottom:4px"><div class="card"><h3>Aporte de valor</h3><p>'+t.v+'</p></div><div class="card"><h3>Optimización</h3><p>'+t.o+'</p>'+(t.m?'<div class="bars"><div class="row"><span>Antes</span><div class="track"><i data-w="100" style="background:var(--bad)"></i></div><b>'+t.m[0]+' '+t.m[2]+'</b></div><div class="row"><span>Ahora</span><div class="track"><i data-w="'+(100-t.pc)+'" style="background:var(--ok)"></i></div><b>'+t.m[1]+' '+t.m[2]+'</b></div></div>':'')+'</div><div class="card" style="display:flex;flex-direction:column;justify-content:center"><h3>Impacto</h3>'+(t.pc?'<div class="big"><span id="num" data-t="'+t.pc+'">0</span>%</div><p style="color:var(--mu)">menos tiempo</p>':'<div class="big" style="font-size:28px">'+t.q[0]+'</div><p style="color:var(--mu)">'+t.q[1]+'</p>')+'</div></div>';
 h+='<div class="url"><input id="u" placeholder="https://… URL de la herramienta" value="'+u+'" oninput="saveU(\''+t.n+'\',this.value)"><a class="btn pr" onclick="openU(event)" href="#">Abrir herramienta ↗</a></div>';
 if(t.f)h+='<div class="flow"><b>Cómo funciona</b><p>'+t.f+'</p></div>';
 if(t.steps){const s=t.steps[sh];h+='<div class="steps" id="stp" style="--p:'+c+'">'+t.steps.map((x,k)=>'<button class="'+(k==sh?'on':'')+'" onclick="pick('+k+')">'+x[0]+'</button>').join('')+'</div><div class="shot" id="shot"><img id="si" src="'+IM[s[2]]+'" onclick="lb(this.src)" alt="'+s[0]+'"><div><h3 id="sh3" style="margin:0 0 6px;color:var(--tx)">'+s[0]+'</h3><p id="sp" style="margin:0">'+s[1]+'</p></div></div>'}
 else h+='<label class="drop" id="dz" for="f">＋ Agregar capturas de la herramienta (se muestran durante la sesión)</label><input id="f" type="file" accept="image/*" multiple hidden onchange="addF(this.files)">';
 h+='<div class="gal" id="gal"></div>';st.innerHTML=h;gal();
 requestAnimationFrame(()=>{st.querySelectorAll('.track i').forEach(e=>e.style.width=e.dataset.w+'%');const n=$('#num');if(n){const T0=performance.now(),tg=+n.dataset.t;(function f(now){const p=Math.min(1,(now-T0)/1000);n.textContent=Math.round(tg*p);if(p<1)requestAnimationFrame(f)})(T0)}})}
function pick(k){sh=k;const s=T[i].steps[k],im=$('#si');document.querySelectorAll('#stp button').forEach((b,j)=>b.classList.toggle('on',j==k));im.style.opacity=0;setTimeout(()=>{im.src=IM[s[2]];im.alt=s[0];im.style.opacity=1},120);$('#sh3').textContent=s[0];$('#sp').textContent=s[1]}
function openU(e){e.preventDefault();let v=$('#u').value.trim();if(!v){$('#u').focus();return}if(!/^https?:\/\//.test(v))v='https://'+v;window.open(v,'_blank','noopener')}
function addF(fs){const k=T[i].n;[...fs].forEach(f=>{const r=new FileReader();r.onload=()=>{(extra[k]=extra[k]||[]).push(r.result);gal()};r.readAsDataURL(f)})}
function gal(){const g=$('#gal');if(g&&i>=0)g.innerHTML=(extra[T[i].n]||[]).map(s=>'<img src="'+s+'" onclick="lb(this.src)" alt="Captura">').join('')}
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;if(e.key=='ArrowRight')go(1);if(e.key=='ArrowLeft')go(-1);if(e.key=='Home')show(-1);if(e.key=='Escape')$('#lb').style.display='none'});
show(-1);
