/* Recherche-Film auf der Wohnglueck-Seite: vom Usability-Test zum Ergebnis.
   Läuft nur, wenn er sichtbar ist; bei "Bewegung reduzieren" steht er still, bis jemand auf Abspielen klickt. */
(()=>{
const TXT={
 de:{alt:"Animation in fünf Schritten: Im Usability-Test klicken sich fünf Testpersonen durch den alten Ablauf: Formular mit „Benutzerkonto erstellen“ abschicken, danach folgen drei weitere Klicks. Beim letzten Fenster hält sich Testperson 1 schon für registriert, Testperson 5 schließt es mit dem X. Testaussage und Audit-Beobachtungen führen zu zwei Optimierungsvorschlägen: Verifizierung und Registrierung vereinen, Schritte vereinen. Vier Issues bekommen eine Priorität und einen Verbesserungsvorschlag und werden umgesetzt. Im neuen Ablauf genügt ein Klick. Ergebnis: rund 8 Prozent weniger Abbrüche bei begonnenen Registrierungen.",
  caps:["Usability-Test","Vom Finding zum Vorschlag","Issues und Verbesserungen","Neuer Ablauf","Ergebnis"],
  // Prioritäten nach den Schweregraden der UX-Evaluierung
  th:["Issue","Priorität","Verbesserung"],hi:"Hoch",mid:"Mittel",fix:"Umgesetzt",
  is:[["Abschluss nach der Code-Eingabe unklar",1,"Code eingeben und registrieren in einem Schritt"],["Zu viele Bestätigungsschritte",0,"Ein Klick statt drei"],["„Mein Konto“ spricht Neue nicht an",0,"Button heißt jetzt „Anmelden“"],["Anmeldestatus nicht erkennbar",0,"Persönliche Begrüßung nach dem Anmelden"]],who:"Testperson ",
  f0:["anna@beispiel.de","••••••••••","••••••••••"],agb:"AGB akzeptiert",b0:"Benutzerkonto erstellen",sent:"Formular abgeschickt",
  m1:"Bitte verifiziere deine E-Mail-Adresse.",b1:"Weiter",m2:"Code gesendet an <b>anna@beispiel.de</b>",f:"Verifizierungscode",b2:"Code verifizieren",
  m3:"<b>Deine Verifizierung war erfolgreich!</b><br>Du kannst dich nun registrieren.",b3:"Registrierung abschließen",
  q:"„Ich dachte, ich bin mit der Verifizierung schon registriert.“",
  n:[["Nach der Verifizierung keine klare Kommunikation zum Abschluss","UX-Audit"],["„Ich dachte, ich bin mit der Verifizierung schon registriert.“","Testperson 1"],["Viele Schritte, die man aktiv auslösen muss","UX-Audit"],["Verifizierung und Registrierung vereinen","Optimierungs\u00advorschlag"],["Schritte vereinen","Optimierungs\u00advorschlag"]],
  m4:"Gib den 6-stelligen Code ein, um deine Registrierung abzuschließen.",b4:"Registrieren",ok:"Registrierung erfolgreich",
  c:n=>"Nach dem Formular: "+n+(n==1?" Klick":" Klicks"),c1:"Nach dem Formular: 1 Klick statt 3",r:"rund",num:n=>"−"+n+" %",rp:"Abbrüche bei begonnenen Registrierungen",rs:"Vorher-Nachher-Vergleich in GA4, ohne A/B-Test",
  note:"Fenster vereinfacht nachgestellt.",pause:"Pause",play:"Abspielen"},
 en:{alt:"Animation in five steps: in the usability test, five participants click through the old flow: submit the form with “Create user account”, then three more clicks follow. At the last window, participant 1 already feels registered and participant 5 closes it with the X. The test statement and audit observations lead to two suggested improvements: merge verification and registration, combine steps. Four issues get a priority and a suggested improvement and are implemented. In the new flow one click is enough. Result: around 8 percent fewer drop-offs among started registrations.",
  caps:["Usability test","From finding to suggestion","Issues and improvements","New flow","Result"],
  th:["Issue","Priority","Improvement"],hi:"High",mid:"Medium",fix:"Done",
  is:[["Unclear ending after entering the code",1,"Enter code and register in one step"],["Too many confirmation steps",0,"One click instead of three"],["“My account” does not speak to newcomers",0,"Button now says “Sign in”"],["Sign-in status not visible",0,"Personal greeting after signing in"]],who:"Participant ",
  f0:["anna@beispiel.de","••••••••••","••••••••••"],agb:"Terms accepted",b0:"Create user account",sent:"Form submitted",
  m1:"Please verify your email address.",b1:"Next",m2:"Code sent to <b>anna@beispiel.de</b>",f:"Verification code",b2:"Verify code",
  m3:"<b>Your verification was successful!</b><br>You can now register.",b3:"Complete registration",
  q:"“I thought I was already registered after the verification.”",
  n:[["No clear message about finishing after the verification","UX audit"],["“I thought I was already registered after the verification.”","Participant 1"],["Many steps people have to trigger themselves","UX audit"],["Merge verification and registration","Suggested improvement"],["Combine steps","Suggested improvement"]],
  m4:"Enter the 6-digit code to complete your registration.",b4:"Register",ok:"Registration successful",
  c:n=>"After the form: "+n+(n==1?" click":" clicks"),c1:"After the form: 1 click instead of 3",r:"around",num:n=>"−"+n+"%",rp:"Drop-offs among started registrations",rs:"Before-and-after comparison in GA4, no A/B test",
  note:"Windows are simplified re-creations.",pause:"Pause",play:"Play"}};
const LAY={wide:{W:1200,H:675,cy:315,gap:610,count:48,cap:628,nx:[340,860],ny:[125,295,465],gy:[210,380],bub:[1015,140],park:[1030,560],res:300},
           tall:{W:420,H:560,cy:262,gap:356,count:34,cap:524,nx:[112,328],ny:[100,240,380],gy:[165,315],bub:[210,112],park:[350,470],res:255}};
// Wer klickt: Formular, Info, Code, Abschluss, Fenster schließen, neuer Ablauf (ohne Namen, nicht Teil des Tests). Das Zitat gehört zu Testperson 1.
const WHO=[4,2,3,1,5,0];
const PRE=3.9, LEN=32.6, DUR=PRE+LEN, FLOW=7.5, END=7.5;   // FLOW/END: Versatz für „Neuer Ablauf“ und „Ergebnis“; PRE: Formular vor Zeitpunkt 0
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const p=(t,a,b)=>io(cl((t-a)/(b-a))), mix=(a,b,k)=>a+(b-a)*k, win=(t,a,b,f=.45)=>Math.min(p(t,a,a+f),1-p(t,b-f,b));

function film(root,lang){
  const T=TXT[lang],L=LAY[root.dataset.layout],tall=root.dataset.layout==="tall";
  root._stop&&root._stop(); root.classList.toggle("rf-tall",tall);
  const note=(i,c)=>`<div class="rf-abs rf-note ${c}" data-e="n${i}"><span>${T.n[i][0]}</span><small>${T.n[i][1]}</small></div>`;
  root.innerHTML=`<div class="rf-view" role="img"><div class="rf-stage" aria-hidden="true">
   <div class="rf-abs rf-glow" data-e="g1"></div><div class="rf-abs rf-glow is-blue" data-e="g2"></div>
   <div class="rf-abs rf-modal rf-form" data-e="mf">${T.f0.map(x=>`<span class="rf-field">${x}</span>`).join("")}<p>✓ ${T.agb}</p><span class="rf-btn">${T.b0}</span></div>
   <div class="rf-abs rf-modal" data-e="m0"><p>${T.m1}</p><span class="rf-btn">${T.b1}</span></div>
   <div class="rf-abs rf-modal" data-e="m1"><p>${T.m2}</p><span class="rf-field" data-e="f1"></span><span class="rf-btn">${T.b2}</span></div>
   <div class="rf-abs rf-modal" data-e="m2"><p>${T.m3}</p><span class="rf-btn">${T.b3}</span></div>
   <svg class="rf-abs rf-arrows" data-e="ar" viewBox="0 0 ${L.W} ${L.H}"></svg>
   ${note(0,"is-p")}${note(1,"is-y")}${note(2,"is-p")}${note(3,"is-g")}${note(4,"is-g")}
   <div class="rf-abs rf-table" data-e="tab"><div class="rf-tr rf-th">${T.th.map(h=>`<span>${h}</span>`).join("")}</div>${T.is.map((x,i)=>`<div class="rf-tr" data-e="r${i}"><b>${x[0]}</b><span><em class="rf-badge" data-e="b${i}"></em></span><span>${x[2]}</span></div>`).join("")}</div>
   <div class="rf-abs rf-modal" data-e="m3"><p>${T.m4}</p><span class="rf-field" data-e="f2"></span><span class="rf-btn">${T.b4}</span></div>
   <div class="rf-abs rf-modal rf-done" data-e="m4"><svg viewBox="0 0 48 48" fill="none" stroke="#1E7B34" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="20"/><path d="M15 25l6.5 6.5L33.5 18" pathLength="1" stroke-dasharray="1" data-e="tick"/></svg><p>${T.ok}</p></div>
   <div class="rf-abs rf-result" data-e="res"><em>${T.r}</em><strong data-e="num"></strong><p>${T.rp}</p><small>${T.rs}</small></div>
   <div class="rf-abs rf-bubble" data-e="bub">${T.q}</div>
   <div class="rf-abs rf-count" data-e="cnt"></div>
   ${T.caps.map((c,i)=>`<div class="rf-abs rf-cap" data-e="c${i}">${c}</div>`).join("")}
   ${WHO.map((w,i)=>`<div class="rf-abs rf-cursor" data-e="k${i}"><i class="rf-ring"></i><svg viewBox="0 0 24 24"><path d="M3 2l17 8-7.3 2.4L9.5 20z" fill="#1D1D1D" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>${w?`<b class="is-t${w}">${tall?"Tester ":T.who}${w}</b>`:""}</div>`).join("")}
  </div></div><div class="rf-bar"><span>${T.note}</span><button type="button"></button></div>`;
  const view=root.querySelector(".rf-view"),stage=root.querySelector(".rf-stage"),btn=root.querySelector("button"),E={};
  view.setAttribute("aria-label",T.alt);
  root.querySelectorAll("[data-e]").forEach(e=>E[e.dataset.e]=e);
  const put=(e,x,y,o=1,s=1,blur=0)=>{e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) scale(${s})`;e.style.opacity=o;e.style.visibility=o<.005?"hidden":"visible";e.style.filter=blur>.1?`blur(${blur}px)`:""};
  const cx=L.W/2;
  const target=m=>{const b=m.querySelector(".rf-btn");return [cx-m.offsetWidth/2+b.offsetLeft+b.offsetWidth*(tall?.3:.6),L.cy-m.offsetHeight/2+b.offsetTop+b.offsetHeight*.6]};
  // Pfeile: vom Zettelrand zum Vorschlag
  function arrows(){
    const r=L.nx[0]+E.n0.offsetWidth/2+6,l=L.nx[1]-E.n3.offsetWidth/2-8,h=tall?6:10;
    E.ar.innerHTML=[[0,0,-1],[1,0,1],[1,1,-1],[2,1,1]].map(([a,b,d])=>{const y1=L.ny[a],y2=L.gy[b]+d*(tall?16:22),m=(r+l)/2;
      return `<path pathLength="1" stroke-dasharray="1" d="M${r} ${y1}C${m} ${y1} ${m} ${y2} ${l} ${y2}"/><path d="M${l-h} ${y2-h*.7}L${l} ${y2}L${l-h} ${y2+h*.7}"/>`}).join("");
  }
  function render(abs){
    const t=abs-PRE, fade=Math.min(p(abs,0,.5),1-p(t,LEN-.5,LEN)), a=abs/DUR*Math.PI*2;
    put(E.g1,cx+Math.cos(a)*L.W*.3,L.H*.45+Math.sin(a)*L.H*.28); put(E.g2,cx-Math.cos(a)*L.W*.34,L.H*.55-Math.sin(a)*L.H*.28);
    // 1 Test: drei Fenster ziehen vorbei
    const s1=Math.min(fade,1-p(t,8.3,8.9)),cam=p(t,-.6,.1)-1+p(t,2.2,2.9)+p(t,4.7,5.4);
    [E.mf,E.m0,E.m1,E.m2].forEach((m,j)=>{const i=j-1,d=Math.abs(i-cam);put(m,cx+(i-cam)*L.gap,L.cy,s1*cl(1-d*.62),1-cl(d)*.06,cl(d)*2)});
    const code="482615",k1=Math.floor(cl((t-3.1)/.9)*6);E.f1.textContent=k1?code.slice(0,k1):T.f;E.f1.classList.toggle("is-on",k1>0);
    // 2 Findings -> Vorschläge
    const out=1-p(t,14.6,15.1);
    [0,1,2].forEach(i=>{const k=p(t,8.9+i*.4,9.5+i*.4);put(E["n"+i],L.nx[0]-(1-k)*40,L.ny[i],k*out,mix(.92,1,k))});
    [0,1].forEach(i=>{const k=p(t,11.9+i*.6,12.5+i*.6);put(E["n"+(3+i)],L.nx[1],L.gy[i],k*out,mix(.85,1,k))});
    E.ar.style.opacity=out;[...E.ar.children].forEach((q,i)=>{const n=i>>1,st=10.9+n*.4;if(i%2)q.style.opacity=p(t,st+.6,st+.8);else{q.style.strokeDashoffset=1-p(t,st,st+.75);q.style.opacity=t<st+.02?0:1}});
    // 3 Issues: Priorität, dann umgesetzt
    const tb=Math.min(p(t,15.1,15.7),1-p(t,22.1,22.6));put(E.tab,cx,L.cy,tb,mix(.96,1,tb));
    T.is.forEach((x,i)=>{const k=p(t,15.5+i*.35,16+i*.35),st=19.4+i*.4,ok=t>=st,b=E["b"+i];E["r"+i].style.opacity=k;E["r"+i].style.transform=`translateY(${(1-k)*12}px)`;
      b.textContent=ok?"✓ "+T.fix:x[1]?T.hi:T.mid;b.className="rf-badge "+(ok?"is-ok":x[1]?"is-hi":"is-mid");b.style.transform=`scale(${ok?mix(1.18,1,p(t,st,st+.35)):1})`});
    // 4 Neuer Ablauf
    const u=t-FLOW;
    const i3=p(u,15.1,15.7),done=p(u,17.9,18.4),o3=1-p(u,20,20.5);
    put(E.m3,cx,L.cy,i3*(1-done),mix(.94,1,i3));put(E.m4,cx,L.cy,done*o3,mix(.9,1,done));E.tick.style.strokeDashoffset=1-p(u,18.3,18.8);
    const k2=Math.floor(cl((u-15.9)/.9)*6);E.f2.textContent=k2?code.slice(0,k2):T.f;E.f2.classList.toggle("is-on",k2>0);
    // Zeiger: fliegt herein, klickt und verschwindet mit seinem Fenster
    const {W,H}=L,f2=(m,f)=>[cx-m.offsetWidth/2+f.offsetLeft+f.offsetWidth*.55,L.cy-m.offsetHeight/2+f.offsetTop+f.offsetHeight*.6];
    const b2=target(E.m2),near=[b2[0]+30,b2[1]+46],clicks=[1.8,4.45,8.0],xb=[cx+E.m2.offsetWidth/2-25,L.cy-E.m2.offsetHeight/2+27];
    [{m:E.mf,j:-1,c:-1.1,k:[[-3.7,-170,H*.25],[-1.5,...target(E.mf)]]},
     {m:E.m0,j:0,c:1.8,k:[[-.1,W*.72,H+50],[1.4,...target(E.m0)]]},
     {m:E.m1,j:1,c:4.45,k:[[2.4,W+50,H*.3],[3.3,...f2(E.m1,E.f1)],[3.9,...f2(E.m1,E.f1)],[4.35,...target(E.m1)]]},
     {m:E.m2,j:2,c:8,k:[[4.9,-170,H*.85],[6,...near],[7.2,...near],[7.8,...b2]]},
     {m:E.m2,j:2,c:7.45,k:[[5.2,W+50,H*.62],[6.5,xb[0]+(tall?0:34),xb[1]+52],[6.9,xb[0]+(tall?0:34),xb[1]+52],[7.35,...xb]]},
     {m:E.m3,c:17.5+FLOW,k:[[15.2+FLOW,W*.75,H+50],[16.1+FLOW,...f2(E.m3,E.f2)],[16.8+FLOW,...f2(E.m3,E.f2)],[17.3+FLOW,...target(E.m3)]]}
    ].forEach(({m,j,c,k},n)=>{
      let i=0;while(i<k.length-2&&t>=k[i+1][0])i++;
      const q=.5-.5*Math.cos(Math.PI*cl((t-k[i][0])/(k[i+1][0]-k[i][0]))),d=j===undefined?0:Math.max(0,cam-j),r=t-c,e=E["k"+n];
      const o=t<k[0][0]?0:j===undefined?1-p(u,17.9,18.2):Math.min(s1,1-cl(d*1.6));
      e.style.transform=`translate(${mix(k[i][1],k[i+1][1],q)-d*L.gap}px,${mix(k[i][2],k[i+1][2],q)}px)`;e.style.opacity=o;e.style.visibility=o<.005?"hidden":"visible";
      const g=e.firstElementChild;g.style.opacity=r>0&&r<.5?1-r/.5:0;g.style.transform=`scale(${mix(.3,1.2,cl(r/.5))})`;
    });
    const bo=win(t,5.8,8.6,.35);put(E.bub,L.bub[0],L.bub[1]+(1-bo)*14,bo);
    // Klickzähler
    const n=clicks.slice(0,3).filter(c=>t>=c).length;E.cnt.textContent=t<10?(n?T.c(n):T.sent):u<17.5?T.sent:T.c1;
    put(E.cnt,cx,L.count,Math.max(Math.min(p(t,-1.1,-.8),1-p(t,8.4,8.8)),win(u,15.5,20.5,.3)));
    // 5 Ergebnis
    const v=t-END,r=Math.min(p(v,20.6,21.2),1-p(t,LEN-.5,LEN));put(E.res,cx,L.res,r,mix(.94,1,p(v,20.6,21.2)));E.num.textContent=T.num(Math.round(p(v,20.8,22.2)*8));
    [[-PRE,8.8],[8.8,15.1],[15.1,22.6],[22.6,28],[28,LEN]].forEach(([x,y],j)=>put(E["c"+j],cx,L.cap,win(t,x,y,.3)));
  }
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let t=reduce?14+PRE:0,on=!reduce,seen=false,last=0,raf=0;
  const label=()=>btn.textContent=on?T.pause:T.play;
  const tick=now=>{raf=0;if(!on||!seen)return;t=(t+Math.min(.1,(now-last)/1000))%DUR;last=now;render(t);raf=requestAnimationFrame(tick)};
  const go=()=>{if(on&&seen&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
  btn.onclick=()=>{on=!on;label();go()};
  const fit=()=>{const k=view.clientWidth/L.W;stage.style.transform=`scale(${k})`;view.style.height=L.H*k+2+"px"};
  const ro=new ResizeObserver(fit);ro.observe(view);
  const vis=new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()},{threshold:.25});vis.observe(view);
  fit();arrows();render(t);label();document.fonts.ready.then(()=>{arrows();render(t)});
  root._stop=()=>{on=false;ro.disconnect();vis.disconnect();cancelAnimationFrame(raf)};
  root.seek=x=>{on=false;label();t=x;render(t)};
}
const root=document.querySelector(".rf");
if(!root)return;
const small=matchMedia("(max-width:1100px)"),html=document.documentElement;
const build=()=>{root.dataset.layout=small.matches?"tall":"wide";film(root,html.lang==="en"?"en":"de")};
let cur=html.lang;
new MutationObserver(()=>{if(html.lang!==cur){cur=html.lang;build()}}).observe(html,{attributes:true,attributeFilter:["lang"]});
small.addEventListener("change",build);
build();
})();
