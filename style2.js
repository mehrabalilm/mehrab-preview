/* Azkar category cards, prayer-times screen and home hero in the new style. All artwork is drawn here (original SVG). Prayer logic is the app's own (computePrayers / nextPrayerInfo). */
(function(){
  'use strict';
  var $=function(s,r){return (r||document).querySelector(s);};
  function AN(n){ try{return AR_NUM(n);}catch(e){return String(n);} }

  /* ---------- original artwork ---------- */
  function mosque(fill,win){
    return '<g fill="'+fill+'">'+
      '<rect x="46" y="64" width="9" height="140"/><path d="M44 64h13l-6.5-20z"/><rect x="42" y="96" width="17" height="4"/><circle cx="50.5" cy="40" r="2.2"/>'+
      '<rect x="245" y="64" width="9" height="140"/><path d="M243 64h13l-6.5-20z"/><rect x="241" y="96" width="17" height="4"/><circle cx="249.5" cy="40" r="2.2"/>'+
      '<path d="M88 150a62 62 0 0 1 124 0z"/><rect x="148.5" y="68" width="3" height="22"/><circle cx="150" cy="64" r="3"/>'+
      '<rect x="78" y="150" width="144" height="60"/>'+
      '<path d="M70 150a14 14 0 0 1 28 0z"/><path d="M202 150a14 14 0 0 1 28 0z"/>'+
      '</g><g fill="'+win+'"><path d="M140 200v-22a10 10 0 0 1 20 0v22z"/><path d="M104 200v-16a7 7 0 0 1 14 0v16z"/><path d="M182 200v-16a7 7 0 0 1 14 0v16z"/></g>';
  }
  function stars(n,seed){ var s='',x=seed; for(var i=0;i<n;i++){ x=(x*9301+49297)%233280; var a=x/233280; x=(x*9301+49297)%233280; var b=x/233280; s+='<circle cx="'+(a*300).toFixed(0)+'" cy="'+(b*90).toFixed(0)+'" r="'+(0.6+b*0.9).toFixed(1)+'" fill="#f6e3a1" opacity="'+(0.35+a*0.5).toFixed(2)+'"/>'; } return s; }
  function crescent(x,y,r){ return '<path d="M'+x+' '+y+'a'+r+' '+r+' 0 1 0 '+(r*0.9)+' '+(r*1.5)+'a'+(r*0.8)+' '+(r*0.8)+' 0 1 1 -'+(r*0.9)+' -'+(r*1.5)+'z" fill="#f0d27a" opacity=".92"/>'; }
  function svgURI(inner,vb){ return "url('data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(vb||'0 0 300 200')+'" preserveAspectRatio="xMidYMax slice">'+inner+'</svg>').replace(/'/g,'%27')+"')"; }
  var ART={};
  ART.dusk=svgURI('<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2a22"/><stop offset=".55" stop-color="#1d5a46"/><stop offset=".85" stop-color="#b8923a"/><stop offset="1" stop-color="#e8c766"/></linearGradient></defs><rect width="300" height="200" fill="url(#g)"/><circle cx="150" cy="150" r="70" fill="#f0d27a" opacity=".18"/>'+stars(18,7)+mosque('#06150f','#e8c766'));
  ART.hero=svgURI('<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a22"/><stop offset=".5" stop-color="#1d5a46"/><stop offset=".82" stop-color="#c9a227"/><stop offset="1" stop-color="#f0d27a"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><circle cx="150" cy="240" r="90" fill="#fff3c4" opacity=".16"/>'+stars(30,5)+'<g transform="translate(45 150) scale(.7)">'+mosque('#06150f','#e8c766')+'</g>','0 0 300 300');
  ART.night=svgURI('<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030d0a"/><stop offset=".7" stop-color="#0d3a2e"/><stop offset="1" stop-color="#1b5a46"/></linearGradient></defs><rect width="300" height="200" fill="url(#g)"/>'+stars(40,3)+crescent(34,24,13)+mosque('#04100c','#c9a227'));
  ART.dawn=svgURI('<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14473a"/><stop offset=".6" stop-color="#3b7a5c"/><stop offset="1" stop-color="#f0d27a"/></linearGradient></defs><rect width="300" height="200" fill="url(#g)"/><circle cx="215" cy="128" r="22" fill="#fff3c4" opacity=".55"/><circle cx="215" cy="128" r="46" fill="#fff3c4" opacity=".14"/>'+stars(8,11)+mosque('#0a2219','#f0d27a'));
  var tile=''; (function(){ for(var r=0;r<5;r++) for(var c=0;c<8;c++){ var x=c*40+(r%2?20:0), y=r*40; tile+='<g transform="translate('+x+','+y+')" fill="none" stroke="#e8c766" stroke-opacity=".55" stroke-width="1"><rect x="8" y="8" width="24" height="24" transform="rotate(45 20 20)"/><rect x="8" y="8" width="24" height="24"/><circle cx="20" cy="20" r="4"/></g>'; } })();
  ART.dome=svgURI('<defs><radialGradient id="g" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#2d7a5e"/><stop offset="1" stop-color="#0a2a20"/></radialGradient></defs><rect width="300" height="200" fill="url(#g)"/>'+tile+'<path d="M0 200V150Q150 40 300 150v50z" fill="#06150f" opacity=".45"/>');
  ART.lamp=svgURI('<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2e25"/><stop offset="1" stop-color="#071a15"/></linearGradient></defs><rect width="300" height="200" fill="url(#g)"/><circle cx="150" cy="70" r="70" fill="#f0d27a" opacity=".12"/>'+stars(22,19)+'<g fill="none" stroke="#e8c766" stroke-opacity=".6" stroke-width="1.2"><path d="M150 40l9 18 20 3-14 14 4 20-19-10-19 10 4-20-14-14 20-3z"/><circle cx="150" cy="75" r="44"/></g>'+mosque('#04100c','#c9a227'));
  var CAT={
    morning:{n:'أذكار الصباح',art:'dawn',ic:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>'},
    evening:{n:'أذكار المساء',art:'dusk',ic:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'},
    prayer:{n:'أذكار بعد الصلاة',art:'dome',ic:'<path d="M3 21V11l9-7 9 7v10M9 21v-6h6v6"/>'},
    sleep:{n:'أذكار النوم',art:'night',ic:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/><path d="M16 4v3M14.5 5.5h3"/>'},
    wake:{n:'أذكار الاستيقاظ',art:'lamp',ic:'<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2M5 4l3 2M19 4l-3 2"/>'}
  };
  var ORDER=['morning','evening','prayer','sleep','wake'];

  var css=[
  '.azg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:10px 0 6px}',
  '.azc{position:relative;height:150px;border-radius:24px;overflow:hidden;border:1px solid rgba(232,199,102,.45);background-size:cover;background-position:center;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.35);display:flex;flex-direction:column;justify-content:flex-end;padding:12px 14px;color:#fff6dc;-webkit-tap-highlight-color:transparent}',
  '.azc::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(3,12,9,.78) 100%);pointer-events:none}',
  '.azc>*{position:relative;z-index:1}',
  '.azc.wide{grid-column:1/-1;height:120px}',
  '.azc b{font-size:18px;font-weight:700;text-shadow:0 1px 6px rgba(0,0,0,.6)}',
  '.azc small{font-size:13px;opacity:.85}',
  '.azc .bd{position:absolute;z-index:1;top:12px;right:12px;width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#f0d27a,#c9a227);display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.4)}',
  '.azc .bd svg{width:22px;height:22px;stroke:#2a1d05;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
  '.azback{display:inline-flex;align-items:center;gap:6px;margin:4px 0 8px;padding:8px 14px;border-radius:999px;background:var(--card);border:1px solid var(--border);color:var(--gold2);font:inherit;font-size:14px;cursor:pointer}',
  /* prayer screen */
  '.np2{position:relative;border-radius:28px;padding:18px 18px 16px;margin:12px 0;border:1px solid rgba(232,199,102,.4);overflow:hidden;text-align:right;background:#0c2a22;box-shadow:0 8px 22px rgba(0,0,0,.35)}',
  '.np2::before{content:"";position:absolute;inset:0;background-size:cover;background-position:center 70%;opacity:.55}',
  '.np2{background:linear-gradient(120deg,#0e3a2e,#1d5a46 55%,#a8832f)}.np2::before{background-image:var(--a-dome);background-size:cover;opacity:.22!important}',
  '.np2::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,16,12,.15),rgba(4,16,12,.7))}',
  '.np2>*{position:relative;z-index:1}',
  '.np2 .np-top{display:flex;justify-content:space-between;color:var(--gold2);font-size:14px}',
  '.np2 .np-top .np-city{color:var(--ink-dim)}',
  '.np2 .np-row{display:flex;justify-content:space-between;align-items:flex-end;margin-top:6px}',
  '.np2 .np-n{font-family:"Aref Ruqaa",serif;color:var(--gold2);font-size:26px;line-height:1.4}',
  '.np2 .np-t{font-size:44px;font-weight:700;color:#fff6dc;line-height:1.1}',
  '.np2 .np-cd{text-align:left;direction:ltr}',
  '.np2 .np-cd small{display:block;direction:rtl;font-size:13px;color:var(--ink-dim)}',
  '.np2 .np-cd .np-c{font-size:26px;color:#9ee6c0;letter-spacing:.04em;font-variant-numeric:tabular-nums}',
  '.card2{background:linear-gradient(165deg,rgba(23,70,56,.85),rgba(10,32,26,.92));border:1px solid rgba(232,199,102,.32);border-radius:28px;padding:16px 16px 14px;margin:14px 0;box-shadow:0 6px 18px rgba(0,0,0,.28)}',
  '.card2 .c2h{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}',
  '.card2 .c2h h3{margin:0;font-size:19px;color:var(--ink);display:flex;align-items:center;gap:8px}',
  '.card2 .c2h h3 svg{width:20px;height:20px;stroke:var(--gold2);fill:none;stroke-width:1.8}',
  '.card2 .chipm{background:rgba(255,255,255,.08);color:var(--gold2);border-radius:999px;padding:5px 12px;font-size:12.5px}',
  '.card2 .ptimes{margin:0;gap:0}',
  '.card2 .prow{background:none!important;border:0!important;border-radius:14px;box-shadow:none!important;padding:13px 12px;font-size:18px;border-bottom:1px solid rgba(255,255,255,.07)!important}',
  '.card2 .prow:last-child{border-bottom:0!important}',
  '.card2 .prow.next{background:rgba(232,199,102,.14)!important}',
  '.card2 .prow span:first-child{display:flex;align-items:center;gap:10px}',
  '.card2 .prow.next span:first-child::after{content:"القادمة";background:linear-gradient(135deg,#f0d27a,#c9a227);color:#2a1d05;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700}',
  '.card2 .prow .tm{color:#fff6dc;font-weight:700}',
  '.card2 .sel-row{margin:8px 0}',
  '.card2 .note{margin-top:10px;font-size:13px;color:var(--ink-dim)}',
  /* home hero */
  '.hh{position:relative;border-radius:30px;overflow:hidden;margin:12px 0;border:1px solid rgba(232,199,102,.5);box-shadow:0 10px 26px rgba(0,0,0,.4);min-height:330px;display:flex;flex-direction:column;padding:16px;text-align:center;color:#fff6dc}',
  '.hh::before{content:"";position:absolute;inset:0;background-image:var(--a-hero);background-size:cover;background-position:center bottom}',
  '.hh::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,16,12,.35),rgba(4,16,12,.15) 45%,rgba(4,16,12,.65))}',
  '.hh>*{position:relative;z-index:1}',
  '.hh .ht{display:flex;justify-content:space-between;align-items:center;font-size:15px}',
  '.hh .ht b{font-size:17px}',
  '.hh .ht a{color:var(--gold2);text-decoration:none;display:flex;align-items:center;gap:6px;font-size:14px}',
  '.hh .hl{margin-top:16px;color:var(--gold2);font-size:14px}',
  '.hh .hn{font-family:"Aref Ruqaa",serif;font-size:34px;color:#f6e3a1;line-height:1.4;text-shadow:0 2px 10px rgba(0,0,0,.6)}',
  '.hh .hm{font-size:50px;font-weight:700;line-height:1.1;text-shadow:0 3px 14px rgba(0,0,0,.6)}',
  '.hh .hc{align-self:center;margin-top:20px;background:rgba(4,16,12,.5);border:1px solid rgba(255,255,255,.18);border-radius:22px;padding:6px 26px;direction:ltr;font-size:24px;font-variant-numeric:tabular-nums;color:#c9f5dd;backdrop-filter:blur(4px)}',
  '.hh .hc small{display:block;font-size:12px;direction:rtl;color:var(--ink-dim)}',
  '.hh .hb{display:flex;gap:10px;margin-top:auto;padding-top:16px}',
  '.hh .hb button,.hh .hb a{flex:1;border:1px solid rgba(255,255,255,.28);background:rgba(4,16,12,.5);color:#fff6dc;border-radius:18px;padding:12px 8px;font:inherit;font-size:15px;font-weight:700;cursor:pointer;text-decoration:none;backdrop-filter:blur(4px)}',
  '.vod{position:relative;border-radius:26px;margin:14px 0;padding:16px 16px 14px;border:1px solid rgba(232,199,102,.35);background:linear-gradient(165deg,#14503f,#0b2a21);overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.3)}',
  '.vod .vh{color:var(--gold2);font-size:14px;margin-bottom:8px}',
  '.vod .vt{font-family:"Amiri Quran","Amiri",serif;font-size:25px;line-height:2.05;color:#fff6dc;text-align:center}',
  '.vod .vb{display:flex;justify-content:center;margin-top:8px}',
  '.vod .vb a{background:rgba(255,255,255,.1);border:1px solid rgba(232,199,102,.4);color:var(--gold2);border-radius:999px;padding:7px 18px;font-size:14px;text-decoration:none}'
  ].join('\n');
  var st=document.createElement('style'); st.textContent=css+'\n:root{--a-dusk:'+ART.dusk+';--a-dawn:'+ART.dawn+';--a-hero:'+ART.hero+';--a-dome:'+ART.dome+'}'; document.head.appendChild(st);

  /* ---------- azkar ---------- */
  var _vA=window.vAdhkar;
  if(typeof _vA==='function') window.vAdhkar=function(tab){
    if(tab===undefined){
      try{ setNav('adhkar'); unwatchReading(); }catch(e){}
      var h='<div class="section-head"><h2 class="ruqaa">الأذكار</h2><p>من حصن المسلم. اختر القسم.</p></div><div class="azg">'+
        ORDER.map(function(k,i){ var c=CAT[k], n=(ADHKAR[k]||[]).length;
          return '<div class="azc'+(i===ORDER.length-1&&ORDER.length%2?' wide':'')+'" style="background-image:'+ART[c.art]+'" onclick="vAdhkar(\''+k+'\')" role="button"><span class="bd"><svg viewBox="0 0 24 24">'+c.ic+'</svg></span><b>'+c.n+'</b><small>'+AN(n)+' ذكر</small></div>'; }).join('')+
        '</div><div class="dua-banner">جزى الله القائم على هذا الموقع خير الجزاء</div>';
      app.innerHTML=h; window.scrollTo(0,0); return;
    }
    var r=_vA.apply(this,arguments);
    try{ var sh=$('.section-head'); if(sh&&!$('.azback')){ var b=document.createElement('button'); b.className='azback'; b.textContent='‹ الأقسام'; b.onclick=function(){ window.vAdhkar(); }; sh.parentNode.insertBefore(b,sh); } }catch(e){}
    return r;
  };

  /* ---------- prayer times ---------- */
  var _vP=window.vPrayer, _ptim=null;
  function fillNP(){
    try{ var city=getCity(), nx=nextPrayerInfo(city).nx, t=$('#npt'); if(t&&nx) t.textContent=fmtT(nx.d,city[3]); }catch(e){}
  }
  if(typeof _vP==='function') window.vPrayer=function(){
    var r=_vP.apply(this,arguments);
    try{
      clearInterval(_ptim);
      var city=getCity(), np=$('.next-prayer');
      if(np&&!np.classList.contains('np2')){
        np.className='np2 art-dusk';
        np.innerHTML='<div class="np-top"><span class="np-l">الصلاة القادمة</span><span class="np-city">'+city[0]+'</span></div><div class="np-row"><div><div class="np-n" id="npn">…</div><div class="np-t" id="npt"></div></div><div class="np-cd"><small>باقي</small><div class="np-c" id="npc">--:--:--</div></div></div>';
        var nx=nextPrayerInfo(city).nx; $('#npn').textContent=nx.n; $('#npc').textContent=fmtCountdown(nx.d-new Date());
        fillNP();
        var pt=$('#ptimes'), c1=document.createElement('div'); c1.className='card2';
        c1.innerHTML='<div class="c2h"><h3>مواقيت اليوم</h3><span class="chipm">'+((typeof METHODS!=='undefined'&&METHODS[city[4]])?METHODS[city[4]].n:'')+'</span></div>';
        pt.parentNode.insertBefore(c1,pt); c1.appendChild(pt);
        var c2=document.createElement('div'); c2.className='card2';
        c2.innerHTML='<div class="c2h"><h3><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>إعدادات</h3></div>';
        c1.parentNode.insertBefore(c2,c1.nextSibling);
        var node=c2.nextSibling, move=[];
        while(node){ if(node.nodeType===1&&node.classList.contains('dua-banner')) break; move.push(node); node=node.nextSibling; }
        move.forEach(function(n){ c2.appendChild(n); });
        var sh=$('.section-head'); if(sh) sh.style.marginBottom='0';
      }
      _ptim=setInterval(function(){ if(!$('#npt')){ clearInterval(_ptim); return; } fillNP(); },1000);
    }catch(e){ try{console.error(e);}catch(_){} }
    return r;
  };

  /* ---------- home ---------- */
  var VERSES=[[2,152],[13,28],[94,6],[65,3],[39,53],[3,139],[2,186],[20,46],[29,69],[40,60],[57,4],[9,40],[2,153],[16,128],[2,45],[94,5],[18,10],[3,159],[25,63],[33,41]];
  function verseCard(){
    try{
      var d=Math.floor(Date.now()/86400000), v=VERSES[d%VERSES.length], s=v[0], a=v[1];
      var q=QURAN[s-1]; if(!q||!q.a[a-1]) return '';
      return '<div class="vod"><div class="vh">آية اليوم · سورة '+q.n+' · الآية '+AN(a)+'</div><div class="vt">﴿ '+q.a[a-1]+' ﴾</div><div class="vb"><a href="#/surah/'+s+'/aya/'+a+'">اقرأ في المصحف</a></div></div>';
    }catch(e){ return ''; }
  }
  function hero(){
    var city=getCity(), nx=nextPrayerInfo(city).nx, h=new Date().getHours();
    var greet=(h>=4&&h<12)?'صباح الخير':(h>=12&&h<18)?'نهارك سعيد':'مساء الخير';
    var act='';
    try{ var s=npState(); act = s==='on' ? '<button onclick="npTest()">🔔 جرّب التنبيه</button>' : (s==='default'||s==='off'||!s) ? '<button onclick="npEnable()">🔔 فعّل التنبيه</button>' : '<a href="#/prayer">⚙ إعدادات التنبيه</a>'; }catch(e){ act='<a href="#/prayer">⚙ إعدادات التنبيه</a>'; }
    return '<div class="hh" id="npstrip"><div class="ht"><b>'+greet+'</b><a href="#/qibla">'+city[0]+' <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg></a></div>'+
      '<div class="hl">الصلاة القادمة</div><div class="hn">'+nx.n+'</div><div class="hm">'+fmtT(nx.d,city[3])+'</div>'+
      '<div class="hc"><small>باقي</small><span id="npcd">'+fmtCountdown(nx.d-new Date())+'</span></div>'+
      '<div class="hb"><a href="#/prayer">كل المواقيت</a>'+act+'</div></div>'+verseCard();
  }
  var _vH=window.vHome;
  if(typeof _vH==='function') window.vHome=function(){
    var r=_vH.apply(this,arguments);
    try{ var o=$('#npstrip'); if(o&&!o.classList.contains('hh')){ var d=document.createElement('div'); d.innerHTML=hero(); while(d.firstChild) o.parentNode.insertBefore(d.firstChild,o); o.remove(); } }catch(e){ try{console.error(e);}catch(_){} }
    return r;
  };
  var hsh=location.hash||'';
  if(hsh===''||hsh==='#/'||hsh.indexOf('#/prayer')===0||hsh.indexOf('#/adhkar')===0) window.route();
})();
