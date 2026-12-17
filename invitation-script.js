/* Wynona's christening invitation: all the JavaScript (with voice-over sync). */

var INVITE={
  name:'Wynona Alexie',
  day:'Monday', mon:'December 2026', dd:'28', time:'8:00 AM',
  church:'St. Dominic of Guzman Parish', churchAddr:'Sto. Dominggo, Nabua, Camarines Sur',
  mass:'Mass at 8:00 AM, then the ceremony',
  venue:'Soroan Residence', venueAddr:'La Purisima Zone 5',
  godNote:'With gratitude to those who will guide her in faith',
  ninang:['Cristine C. Baldoza','Judith N. Baldoza','Francine Kaye S. Buquiron','Monica B. Niar','Carol L. Oblino','Ivy Gayle S. Bebonia'],
  ninong:['Matt Glenn L. Laynesa','Jubert P. Benico','Vicente Luterio','Joseph R. Andaya','Jomer L. Soroan','Jeric P. Garlando'],
  gift1:'Your love and presence are the greatest gifts we could ask for.',
  gift2:'If you wish to give something, anything is appreciated.',
  attire:'Casual clothes with a touch of pastel colors.',
  closing:'With love, the family of Wynona Alexie S. Malapit',
  musicVolume:0.12,      /* background music when no one is speaking (0 to 1) */
  musicUnderVoice:0.01   /* background music while the voice-over speaks (0 to 1) */
};



(function(){
var cfg=INVITE;
function fill(id,arr,d){var el=document.getElementById(id);arr.forEach(function(n,i){var p=document.createElement('p');p.style.cssText='--i:'+i+';--d:'+d+'s';p.textContent=n;el.appendChild(p)})}
fill('ninangList',cfg.ninang,2.4);fill('ninongList',cfg.ninong,2.6);
[].forEach.call(document.querySelectorAll('[data-tf]'),function(e){e.dataset.t=cfg[e.dataset.tf]+(e.dataset.ts||'')});
document.querySelectorAll('[data-f]').forEach(function(e){e.textContent=cfg[e.dataset.f]});
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var sc=[].slice.call(document.querySelectorAll('.scene')),pg=[].slice.call(document.querySelectorAll('.pg i')),N=sc.length,T=[9200,18600,7200,21100],cur=0,timer;
/* bunting */
var cl=['#f4b6c0','#a9c3a6','#f0c2a8','#f4b6c0','#cfd8b8','#f0c2a8'],h='<path d="M0 6Q200 30 400 6" stroke="#b89a96" fill="none"/>';
for(var i=0;i<8;i++){var x=14+i*48,t=(x+17)/400,y=6+48*t*(1-t);h+='<polygon points="'+x+','+y+' '+(x+34)+','+(y+3)+' '+(x+17)+','+(y+38)+'" fill="'+cl[i%6]+'"/>'}
document.getElementById('bun').innerHTML=h;
/* decor [symbol,x%,y%,width%,color,delay] */
var P='#f2a0b4',L='#f7c5cf',Y='#f4cf5a',W='#fff';
var D=[
[['dz',1,20,7,0,3.2],['dz',91,22,7,0,3.6],['sp',2,34,8,W,2.8],['sp',89,38,7,W,3.4],['bf',87,9,9,P,3],['bf',2,48,8,L,3.5],['fl',-2,68,12,P,2.4],['fl',88,62,12,L,2.6],['bl',0,56,9,'#f6c1b6',2.2],['bl',89,50,9,'#c5dcc4',2.5],['dz',1,90,6,0,3.9],['fl',88,82,12,P,2.9]],
[['dz',1,12,7,0,.8],['dz',91,14,7,0,1],['bl',0,24,9,'#f6c1b6',.9],['bl',89,28,9,'#c5dcc4',1],['bf',88,6,9,P,1],['bf',1,5,8,L,1.5],['fl',-2,86,12,P,4.4],['fl',89,86,12,L,4.6],['sp',3,48,6,W,1.8],['sp',91,52,6,W,2]],
[['dz',1,4,6,0,.5],['dz',92,4,6,0,.6],['bf',3,12,7,P,1],['bf',89,12,7,L,1.2],['fl',-2,92,10,P,2],['fl',92,92,10,L,2.2]],
[['bl',0,16,9,'#f6c1b6',1],['bl',90,34,8,'#c5dcc4',1.2],['bf',88,6,9,P,.6],['bf',1,52,7,L,2],['dz',92,22,6,0,1],['dz',1,34,5,0,1.4]],
[['bf',2,14,10,P,1],['bf',88,12,9,L,1.4],['dz',1,40,6,0,2],['dz',92,44,6,0,2.2],['sp',3,28,6,W,2.4],['sp',90,30,6,W,3],['fl',-2,82,13,P,2],['fl',87,84,13,L,2.2],['fl',-1,92,10,'#e86f88',2.6],['fl',91,94,9,L,3]]
];
D.forEach(function(list,k){list.forEach(function(e){var s=document.createElement('span');s.className='dc pop';s.style.cssText='left:'+e[1]+'%;top:'+e[2]+'%;width:'+e[3]+'%;--d:'+e[5]+'s;'+(e[4]?'color:'+e[4]:'');s.innerHTML='<i class="'+e[0]+'" style="display:block"><svg viewBox="0 0 40 40"><use href="#'+e[0]+'"/></svg></i>';sc[k].appendChild(s)})});
/* typing */
function typeAll(s){[].forEach.call(s.querySelectorAll('[data-t]'),function(el){var t=el.dataset.t;clearInterval(el._i);clearTimeout(el._o);el.innerHTML='<span class="gh"></span><span class="ty" aria-hidden="true"></span>';el.firstChild.textContent=t;var y=el.lastChild;if(RM){y.textContent=t;return}el._o=setTimeout(function(){var n=0;el._i=setInterval(function(){y.textContent=t.slice(0,++n);if(n>=t.length)clearInterval(el._i)},+el.dataset.s||55)},+el.dataset.d||0)})}
/* background music */
var VO=false,SS=window.speechSynthesis,vb=document.getElementById('vbtn');

/* fallback music-box tune, used only if the music file cannot play */
var AC=null,MU=null,TWK=[[0,1],[0,1],[7,1],[7,1],[9,1],[9,1],[7,2],[5,1],[5,1],[4,1],[4,1],[2,1],[2,1],[0,2],[7,1],[7,1],[5,1],[5,1],[4,1],[4,1],[2,2],[7,1],[7,1],[5,1],[5,1],[4,1],[4,1],[2,2],[0,1],[0,1],[7,1],[7,1],[9,1],[9,1],[7,2],[5,1],[5,1],[4,1],[4,1],[2,1],[2,1],[0,2]];
function tone(f,t,d,g){var o=AC.createOscillator(),o2=AC.createOscillator(),e=AC.createGain(),h=AC.createGain();o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;h.gain.value=.25;o2.connect(h);h.connect(e);o.connect(e);e.connect(MU.m);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.012);e.gain.exponentialRampToValueAtTime(.001,t+d*1.6);o.start(t);o2.start(t);o.stop(t+d*1.7);o2.stop(t+d*1.7)}
function tick(t){var n=Math.floor(AC.sampleRate*.03),b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0),i;for(i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='highpass';f.frequency.value=6000;g.gain.value=.06;s.connect(f);f.connect(g);g.connect(MU.m);s.start(t)}
function pass(){if(!MU)return;var t=AC.currentTime+.1,B=.49,t0=t,BS=[130.81,174.61,174.61,130.81,130.81,196,130.81,196,130.81,174.61,174.61,130.81];TWK.forEach(function(n){tone(261.63*Math.pow(2,n[0]/12),t,n[1]*B,.5);t+=n[1]*B});BS.forEach(function(f,k){tone(f,t0+k*4*B,B*2,.3);tone(f,t0+(k*4+2)*B,B*2,.22)});for(var q=0;q<48;q++)tick(t0+(q+.5)*B);MU.t=setTimeout(pass,(t-AC.currentTime+1.2)*1000)}
function startSynth(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){return}if(MU)return;var m=AC.createGain();m.gain.value=0;m.connect(AC.destination);m.gain.linearRampToValueAtTime(INVITE.musicVolume,AC.currentTime+1.5);MU={m:m};pass()}
function stopSynth(){if(!MU)return;clearTimeout(MU.t);var m=MU.m;m.gain.cancelScheduledValues(AC.currentTime);m.gain.setValueAtTime(m.gain.value,AC.currentTime);m.gain.linearRampToValueAtTime(0,AC.currentTime+.5);MU=null;setTimeout(function(){try{m.disconnect()}catch(e){}},700)}
var BGSRC='assets/music.mp3',BG=null,bgOn=false,bgFade,usingBuf=false,wbBuf=null,wbSrc=null,wbGain=null;
function fadeTo(a,v,ms,done){clearInterval(bgFade);var s=a.volume,st=Date.now();bgFade=setInterval(function(){var p=Math.min(1,(Date.now()-st)/ms);a.volume=Math.max(0,Math.min(1,s+(v-s)*p));if(p>=1){clearInterval(bgFade);if(done)done()}},40)}
function ensureBG(){if(!BG){BG=new Audio();BG.loop=true;BG.preload='auto';BG.setAttribute('playsinline','');BG.addEventListener('error',useBuf);BG.src=BGSRC}return BG}
function watch(){setTimeout(function(){if(bgOn&&!usingBuf&&BG&&BG.currentTime<.2)useBuf()},2500)}
function startBuf(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){startSynth();return}
  function go2(){if(!bgOn)return;wbGain=AC.createGain();wbGain.gain.value=0;wbGain.connect(AC.destination);wbSrc=AC.createBufferSource();wbSrc.buffer=wbBuf;wbSrc.loop=true;wbSrc.connect(wbGain);wbSrc.start();wbGain.gain.linearRampToValueAtTime(BGV(),AC.currentTime+1.5)}
  if(wbBuf){go2();return}
  fetch(BGSRC).then(function(r){return r.arrayBuffer()}).then(function(ab){AC.decodeAudioData(ab,function(b){wbBuf=b;go2()},function(){if(bgOn)startSynth()})}).catch(function(){if(bgOn)startSynth()})}
function stopBuf(){if(!wbGain)return;var g=wbGain,s=wbSrc;wbGain=null;wbSrc=null;g.gain.cancelScheduledValues(AC.currentTime);g.gain.setValueAtTime(g.gain.value,AC.currentTime);g.gain.linearRampToValueAtTime(0,AC.currentTime+.5);setTimeout(function(){try{s.stop();g.disconnect()}catch(e){}},700)}
function useBuf(){if(usingBuf||!bgOn)return;usingBuf=true;try{BG.pause()}catch(e){}startBuf()}
function startMusic(){if(bgOn)return;bgOn=true;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  if(usingBuf){startBuf();return}
  ensureBG();BG.volume=0;var p=BG.play();
  if(p&&p.then)p.then(watch).catch(function(e){if(e&&e.name==='NotAllowedError')bgOn=false;else useBuf()});
  fadeTo(BG,BGV(),1500)}
function stopMusic(){stopSynth();stopBuf();if(!bgOn)return;bgOn=false;if(BG&&!usingBuf){var a=BG;fadeTo(a,0,500,function(){a.pause()})}}
vb.onclick=function(e){e.stopPropagation();VO=!VO;vb.setAttribute('aria-pressed',VO);vb.textContent=VO?'\uD83D\uDD07 Stop music':'\uD83C\uDFB5 Play music';if(VO)startMusic();else stopMusic()};
/* voice-over: the voice decides when each page shows */
var B=[0,9.2,27.8,35,56.1],VX=true,VOXok=false,VOX=new Audio();VOX.preload='auto';VOX.volume=1;VOX.setAttribute('playsinline','');VOX.src='assets/voiceover.mp3';
var xb=document.getElementById('xbtn');
function vact(){return VX&&VOXok}
function BGV(){return(VX&&VOXok&&!VOX.paused&&!VOX.ended)?INVITE.musicUnderVoice:INVITE.musicVolume}
function duck(){var v=BGV();try{if(BG&&!usingBuf&&bgOn)fadeTo(BG,v,700);if(wbGain)wbGain.gain.linearRampToValueAtTime(v,AC.currentTime+.7)}catch(e){}}
function voiceStart(){if(!VX)return;try{VOX.currentTime=0;VOXok=true;var p=VOX.play();if(p&&p.catch)p.catch(function(){VOXok=false;duck();go(cur,true)})}catch(e){VOXok=false}}
setInterval(function(){if(!vact()||VOX.paused)return;var t=VOX.currentTime,k=0,j;for(j=0;j<B.length;j++)if(t>=B[j])k=j;if(k!==cur)go(k,true)},100);
VOX.addEventListener('ended',duck);
xb.onclick=function(e){e.stopPropagation();VX=!VX;xb.setAttribute('aria-pressed',VX);xb.textContent=VX?'\uD83C\uDF99 Voice on':'\uD83C\uDF99 Voice off';var started=cv.classList.contains('gone');clearTimeout(timer);
  if(VX){if(started){VOXok=true;VOX.currentTime=B[cur]+.02;var p=VOX.play();if(p&&p.catch)p.catch(function(){VOXok=false;go(cur,true)})}}
  else{VOX.pause();if(started&&!RM&&cur<N-1)timer=setTimeout(function(){go(cur+1)},T[cur])}
  setTimeout(duck,50)};
function go(i,fv){clearTimeout(timer);if(i<0)i=0;if(i>=N)i=0;cur=i;sc.forEach(function(s,k){s.classList.toggle('on',k===i)});pg.forEach(function(p,k){p.classList.toggle('on',k<=i)});sc[i].scrollTop=0;typeAll(sc[i]);
  if(!fv&&vact()){try{VOX.currentTime=B[i]+.02}catch(e){}if(VOX.paused){var p=VOX.play();if(p&&p.catch)p.catch(function(){})}setTimeout(duck,50)}
  if(!RM&&i<N-1&&!vact())timer=setTimeout(function(){go(i+1)},T[i])}
function firstTap(e){document.removeEventListener('click',firstTap,true);document.removeEventListener('keydown',firstTap,true);if(VO||(e.target&&e.target.closest&&e.target.closest('#vbtn')))return;VO=true;vb.setAttribute('aria-pressed',true);vb.textContent='\uD83D\uDD07 Stop music';startMusic()}
document.addEventListener('click',firstTap,true);document.addEventListener('keydown',firstTap,true);
document.getElementById('next').onclick=function(){go(cur+1)};
document.getElementById('prev').onclick=function(){go(cur-1)};
var stg=document.getElementById('stage');
stg.addEventListener('click',function(e){if(e.target.closest('button'))return;var r=stg.getBoundingClientRect();if(e.clientX-r.left<r.width*.3)go(cur-1);else go(cur+1)});
addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
function autoStart(){try{ensureBG();BG.volume=0;var p=BG.play();if(p&&p.then)p.then(function(){bgOn=true;watch();VO=true;vb.setAttribute('aria-pressed',true);vb.textContent='\uD83D\uDD07 Stop music';fadeTo(BG,BGV(),1500);document.removeEventListener('click',firstTap,true);document.removeEventListener('keydown',firstTap,true)}).catch(function(){})}catch(e){}}
var cv=document.getElementById('cover');
(function(){var im=document.querySelectorAll('.scene img')[2]||document.querySelector('.scene img');if(im)document.getElementById('cvimg').src=im.src})();
cv.onclick=function(){voiceStart();cv.classList.add('gone');setTimeout(function(){cv.style.display='none'},800);if(!VO){VO=true;vb.setAttribute('aria-pressed',true);vb.textContent='\uD83D\uDD07 Stop music';startMusic()}go(0);setTimeout(duck,300)};
autoStart();
go(0);clearTimeout(timer);
})();

