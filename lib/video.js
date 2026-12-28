/* İlan videosu: 1080x1920, 14-30 sn. videoCiz(x,t,d,im) t anındaki kareyi çizer; im: [{i:görsel,e:etiket}], en çok VN tane. */
let VB=2.0337;const VN=12,VO_=6,VKP=2.8; // müziğin bir ölçüsü (seçilen müziğe göre değişir, vMuzik), en çok fotoğraf, kendiliğinden seçilen, kapanış süresi
const vMuzik=o=>{VB=o};
const vOlcu=n=>Math.max(6,n),vSure=n=>vOlcu(n)*VB+VKP; // 6 fotoğrafa kadar 15 sn, sonra her fotoğraf bir ölçü (2 sn) ekler
const VD={1:[6],2:[3,3],3:[2,2,2],4:[2,1,2,1],5:[2,1,1,1,1],6:[1,1,1,1,1,1]}; // kaç fotoğrafta hangisi kaç ölçü kalır
const VO=['Dış cephe','Genel görünüm','Vitrin','Salon','İç mekân','Mutfak','Yatak odası','Teras','Bahçe','Balkon','Manzara','Yol cephesi','Ofis','Oturma odası','Ağaçlar','Su kaynağı','Yapı','Toplantı odası','Türk hamamı','Sauna','Banyo','Çocuk odası','Giyinme odası','Depo','Antre','Kiler','Otopark','Tuvalet','Harita','Kat planı'];
// etiketler: her fotoğrafın etiketi. Önce her yerden birer tane, yer kalırsa sıradakiler
function videoSec(et){const s=VO.map(e=>et.indexOf(e)).filter(i=>i>=0).slice(0,VO_);if(!s.length)return et.map((_,i)=>i).slice(0,VO_);if(!s.includes(0)&&!et[0]){s.unshift(0);s.length=Math.min(VO_,s.length)}for(let i=0;i<et.length&&s.length<VO_;i++)if(!s.includes(i))s.push(i);return s}
function videoCiz(x,t,d,im){
 const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),s=(a,b)=>cl((t-a)/(b-a)),out=v=>1-(1-v)**3,io=v=>v<.5?4*v**3:1-(-2*v+2)**3/2,geri=v=>1+2.2*(v-1)**3+1.2*(v-1)**2,mix=(a,b,p)=>a+(b-a)*p;
 const U=hikayeCiz(x,'arac',d,[]),{Y,K,IM,kutu,font}=U,PH=1290,KO='#07363c',AC='#35d6d4',n=im.length,N=vOlcu(n),son=N*VB,ol=VD[n]||Array(n).fill(1),bs=ol.map((_,k)=>ol.slice(0,k).reduce((a,b)=>a+b,0)*VB);
 x.textBaseline='alphabetic';x.globalAlpha=1;kutu(0,0,1080,1920,KO);
 // fotoğraf: yavaşça yana kayar ve yaklaşır
 const foto=i=>{const q=im[i],t0=bs[i],p=cl((t-t0+.4)/(ol[i]*VB+.8)),[a,b]=q.k||(i%2?[.75,.3]:[.25,.7]),z=(q.z||1)*mix(1,1.07,p),o=Math.max(1080/q.i.width,PH/q.i.height)*z,w=1080/o,h=PH/o;x.drawImage(q.i,(q.i.width-w)*mix(a,b,p),(q.i.height-h)*.5,w,h,0,0,1080,PH)};
 x.save();x.beginPath();x.rect(0,0,1080,PH);x.clip();
 let i=n-1;while(i&&t<bs[i])i--;const b0=bs[i],b1=b0+ol[i]*VB,g=i?io(s(b0,b0+.42)):1;
 if(g<1){x.save();x.translate(-420*g,0);foto(i-1);x.restore();x.save();x.beginPath();x.rect(1080*(1-g),0,1080,PH);x.clip();x.translate(420*(1-g),0);foto(i);x.restore();kutu(1080*(1-g)-7,0,g>.99?0:14,PH,AC)}else foto(i);
 const gr=x.createLinearGradient(0,0,0,330);gr.addColorStop(0,'rgba(4,30,34,.42)');gr.addColorStop(1,'rgba(4,30,34,0)');x.fillStyle=gr;x.fillRect(0,0,1080,330);
 // yer etiketi
 const e=im[i].e;if(e){const b0_=i?b0:-1,p=geri(s(b0_+.3,b0_+.62)),c=1-s(b1-.12,b1);font(800,50,'Figtree');const w=x.measureText(e).width+72;x.globalAlpha=s(b0_+.3,b0_+.42)*c;kutu(72,PH-190+(1-p)*70,w,92,'#fff',26);Y(e,108,PH-126+(1-p)*70,{w:800,s:50,c:'#07363c'});x.globalAlpha=1}
 x.restore();
 U.L(1008,226);
 // alt pano: satırlar maskeyle yükselir
 const sat=(a,b,y,h,ciz)=>{const gi=out(s(a,a+.42)),ck=s(b-.22,b);if(t<a||ck>=1)return;x.save();x.beginPath();x.rect(0,y-h,1080,h*1.32);x.clip();x.translate(0,(1-gi)*h*1.3-ck*ck*h*1.3);ciz();x.restore()};
 const B=k=>Math.round(k*N/6)*VB,yer=d.mah+', '+d.ilce;
 sat(-1,d.gizli?son:VB,1440,130,()=>Y(d.bas,68,1440,{w:800,s:142,c:'#fff',ls:-.035}));
 if(!d.gizli)sat(VB+.1,son,1440,130,()=>Y(d.fiyat,68,1440,{w:800,s:142,c:'#fff',ls:-.035}));
 const iki=(a,b,p,q)=>{sat(a,b,1544,56,()=>Y(p,72,1544,{w:700,s:56,c:'#fff',min:36}));sat(a+.1,b,1620,48,()=>Y(q,72,1620,{w:600,s:46,c:'#bfe6e8',min:32}))};
 iki(-1,B(2),yer,d.mevki||d.baslik);
 const uc=(a,b,L)=>L.forEach(([v,k],j)=>{const X=72+j*318;sat(a+j*.08,b,1566,84,()=>Y(v,X,1566,{w:800,s:78,c:AC,m:270,ls:-.03,min:44}));sat(a+j*.08+.08,b,1628,42,()=>Y(k,X,1628,{w:600,s:40,c:'#fff',m:300}))});
 uc(B(2)+.05,B(d.s2.length?4:5),d.s1);uc(B(4)+.05,B(5),d.s2);
 iki(B(5)+.05,son,d.baslik,yer);
 if(t>=son)kapanisCiz(x,t-son,d,d.ozet,yer)
}

// kapanış: logo, telefon, ad ve iki satır yazı. k kapanışın kaçıncı saniyesi
function kapanisCiz(x,k,d,s1,s2){
 const{Y,K,IM,kutu}=hikayeCiz(x,'arac',d,[]),AC='#35d6d4',cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),out=v=>1-(1-v)**3,io=v=>v<.5?4*v**3:1-(-2*v+2)**3/2,geri=v=>1+2.2*(v-1)**3+1.2*(v-1)**2,mix=(a,b,p)=>a+(b-a)*p;
 const p=io(cl(k/.5));x.save();x.beginPath();x.rect(0,1920-1920*p,1080,1920);x.clip();kutu(0,0,1080,1920,'#fff');kutu(0,1920-1920*p,1080,p>.99?0:16,AC);
  const a=geri(cl((k-.3)/.45));if(k>.3&&!d.logo){x.globalAlpha=cl((k-.3)/.15);Y(d.ofis||d.ad,540,690,{w:800,s:110,al:'center',c:'#07363c',min:40});x.globalAlpha=1}else if(k>.3){const[X,Z,w,h]=logoKirp(d.logo),o=Math.min(640/w,330/h)*mix(.7,1,a);x.globalAlpha=cl((k-.3)/.15);x.imageSmoothingQuality='high';x.drawImage(d.logo,X,Z,w,h,540-w*o/2,640-h*o/2,w*o,h*o);x.globalAlpha=1}
  const up=(a0,y,h,c)=>{const v=out(cl((k-a0)/.45));if(v<=0)return;x.save();x.beginPath();x.rect(0,y-h,1080,h*1.35);x.clip();x.translate(0,(1-v)*h*1.35);c();x.restore()};
  up(.5,1010,120,()=>Y(d.tel||d.ad,540,1010,{w:800,s:128,c:'#006d78',al:'center',ls:-.02}));up(.62,1090,56,()=>K(540,1090,{s:46,al:'center'}));
  up(.78,1262,60,()=>Y(s1,540,1262,{w:700,s:52,al:'center'}));up(.86,1330,50,()=>Y(s2,540,1330,{s:44,c:'#4c5c5a',al:'center'}));
  if(k>.95){x.globalAlpha=cl((k-.95)/.3);IM(540,1580,{al:'center'});x.globalAlpha=1}x.restore()}

/* kareleri sırayla çizip H.264 olarak sıkıştırır, hazır müzikle birlikte mp4 yapar. Her şey telefonda olur, sunucuya bir şey gitmez. */
const vHiz=n=>n>14?3e6:n>6?4.2e6:5e6;
const VAC=['avc1.640028','avc1.4d0028','avc1.42e028'];
async function videoKodek(n=6){if(!('VideoEncoder'in window))return null;for(const codec of VAC){const k={codec,width:1080,height:1920,bitrate:vHiz(n),framerate:30,avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(k)).supported)return k}catch{}}return null}
// o: çizim işlevi, süre ve müzik dosyasının süresi
async function videoYap(d,im,ses,k,ilerle,dur=()=>false,o={}){
 const ciz=o.ciz||videoCiz,sn=o.sn||vSure(im.length),boy=o.boy||VN*VB+VKP;
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d',{alpha:false}),FP=30,N=Math.round(sn*FP);let hata=null;
 const m=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:k.tur||'avc',width:1080,height:1920,frameRate:FP},audio:{codec:'aac',numberOfChannels:2,sampleRate:48000},fastStart:'in-memory'});
 // müzik önceden AAC: ADTS başlıkları atılır, paketler olduğu gibi konur
 const a=new Uint8Array(ses);let ai=0,atla=Math.round((boy-sn)*48000/1024); // müzik en uzun video içindir; kısa videoda baştan ölçü atlanır, sonu hep kapanışa denk gelir
 const sesKoy=son=>{while(sesP+7<a.length&&ai*1024/48000<son){const u=(a[sesP+3]&3)<<11|a[sesP+4]<<3|a[sesP+5]>>5,h=a[sesP+1]&1?7:9;if(atla){atla--;sesP+=u;continue}m.addAudioChunkRaw(a.slice(sesP+h,sesP+u),'key',Math.round(ai*1024e6/48000),Math.round(1024e6/48000),ai?undefined:{decoderConfig:{codec:'mp4a.40.2',numberOfChannels:2,sampleRate:48000,description:new Uint8Array([0x11,0x90])}});sesP+=u;ai++}};let sesP=0;
 const e=new VideoEncoder({output:(p,q)=>m.addVideoChunk(p,q),error:q=>{hata=q}}),{tur,...ay}=k;e.configure(ay);
 try{for(let f=0;f<N;f++){if(hata)throw hata;if(dur())return null;ciz(x,f/FP,d,im);const v=new VideoFrame(c,{timestamp:Math.round(f*1e6/FP),duration:Math.round(1e6/FP)});e.encode(v,{keyFrame:f%60==0});v.close();
   if(f%6==0){ilerle(f/N,c);await new Promise(r=>setTimeout(r))}while(e.encodeQueueSize>6&&!hata)await new Promise(r=>setTimeout(r,8))}
  await e.flush();if(hata)throw hata;sesKoy(sn);m.finalize();ilerle(1);return new Blob([m.target.buffer],{type:'video/mp4'})}finally{if(e.state!='closed')e.close()}}
