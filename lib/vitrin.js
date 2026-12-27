/* Haftalık Vitrin: emlakçının kendi ilanlarından toplu görsel (sayfa başına en çok 4 ilan) ve video.
   d: {ad,ofis,tel,logo,ini,gizli,tarih,say}  L: [{i:görsel|null,islem,bas,oz,mah,ilce,fiyat}] */
const VTS=4,VTN=20,VTU=31; // sayfadaki ilan, videodaki en çok ilan, uzun müziğin ölçü sayısı
// son sayfada tek ilan kalmasın diye bir önceki sayfadan bir ilan alınır
function vitrinBol(L){const o=[];for(let i=0;i<L.length;i+=VTS)o.push(L.slice(i,i+VTS));const s=o.at(-1);if(o.length>1&&s.length==1)s.unshift(o.at(-2).pop());return o}
function vitrinArac(x,d){const U=hikayeCiz(x,'arac',d,[]),{Y,kutu}=U,ana=l=>d.gizli?l.bas:l.fiyat;
 const foto=(l,a,b,w,h,r,z=1,k=.5)=>{x.save();x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h);x.clip();if(l.i){const o=Math.max(w/l.i.width,h/l.i.height)*z,W=w/o,H=h/o;x.drawImage(l.i,(l.i.width-W)*k,(l.i.height-H)/2,W,H,a,b,w,h)}else U.F(null,a,b,w,h);x.restore()};
 const rozet=(l,a,b,s)=>{U.font(800,s,'Figtree');const w=x.measureText(l.islem).width+s*1.3;kutu(a,b,w,s*1.8,'#35d6d4',s*.9);Y(l.islem,a+s*.65,b+s*1.25,{w:800,s,c:'#052d32'})};
 return{...U,ana,foto,rozet}}
function vitrinCiz(x,d,L,duzen){
 const{Y,K,IM,L:logo,kutu,ana,foto,rozet}=vitrinArac(x,d),n=L.length,X0=60,Y0=418,G=960,H=1056,ar=24,KO='#07363c';
 x.textBaseline='alphabetic';x.shadowColor='transparent';kutu(0,0,1080,1920,KO);logo(1020,226);
 Y('Haftalık Vitrin',58,306,{w:800,s:96,c:'#fff',ls:-.035,m:d.logo?680:960});Y(d.tarih,62,368,{w:600,s:42,c:'#8fd6d8',m:d.logo?670:960});
 // dikey kart: üstte fotoğraf, altta yazı
 const dik=(l,a,b,w,h,s)=>{const t=s*3.75,m=w-s*1.1;kutu(a,b,w,h,'#fff',32);foto(l,a,b,w,h-t,[32,32,0,0]);if(!d.gizli)rozet(l,a+20,b+20,Math.max(26,s*.5));const p=a+s*.55,q=b+h-t;
  Y(ana(l),p-2,q+s*1.18,{w:800,s,c:'#006d78',ls:-.03,m});Y(l.mah+(w>600?', '+l.ilce:''),p,q+s*2.02,{w:700,s:s*.62,m,min:24});Y(l.oz,p,q+s*2.88,{w:500,s:s*.6,c:'#43524f',m,min:24})};
 // yatay satır: solda fotoğraf, sağda yazı
 const yat=(l,a,b,w,h,f,s)=>{kutu(a,b,w,h,'#fff',32);foto(l,a,b,f,h,[32,0,0,32]);if(!d.gizli)rozet(l,a+18,b+18,Math.max(26,s*.42));const p=a+f+s*.6,m=w-f-s*1.1,q=b+h/2-(h>300?s*.38:0);
  Y(ana(l),p-2,q-s*.5,{w:800,s,c:'#006d78',ls:-.03,m});Y(l.mah,p,q+s*.36,{w:700,s:s*.62,m,min:26});Y(l.oz+(h>300?'':', '+l.ilce),p,q+s*1.14,{w:500,s:s*.56,c:'#43524f',m,min:24});if(h>300)Y(l.ilce,p,q+s*1.86,{w:500,s:s*.56,c:'#43524f',m})};
 if(n==1)dik(L[0],X0,Y0,G,H,104);
 else if(duzen=='kart'){const w=(G-ar)/2,h=(H-ar)/2;if(n==2)L.forEach((l,i)=>dik(l,X0+i*(w+ar),Y0,w,H,68));else if(n==3){dik(L[0],X0,Y0,G,h,72);dik(L[1],X0,Y0+h+ar,w,h,62);dik(L[2],X0+w+ar,Y0+h+ar,w,h,62)}else L.forEach((l,i)=>dik(l,X0+(i%2)*(w+ar),Y0+(i>>1)*(h+ar),w,h,62))}
 else{const h=(H-ar*(n-1))/n;L.forEach((l,i)=>yat(l,X0,Y0+i*(h+ar),G,h,[0,0,450,420,350][n],[0,0,84,76,72][n]))}
 Y(d.tel||d.ofis||d.ad,60,1590,{w:800,s:84,c:'#fff',m:960,ls:-.01});K(62,1654,{s:42,c:'#fff',m:956});IM(62,1722,{z:KO,p:'#fff',v:'#fff',c:'#cfe9ea'})}

/* video: açılışta yelpaze, sonra kartlar destenin üstünden sırayla savrulur. İlan başına 6 vuruş, yavaş müzikte 5 (yaklaşık 3 sn) */
const vtAdim=()=>VB/4*(VB>2.2?5:6),vtSure=n=>VB+n*vtAdim()+VKP;
function vitrinVCiz(x,t,d,L){
 const{Y,K,IM,L:logo,kutu,ana,foto,rozet}=vitrinArac(x,d),n=L.length,ad=vtAdim(),son=VB+n*ad,KO='#07363c',AC='#35d6d4';
 const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),s=(a,b)=>cl((t-a)/(b-a)),out=v=>1-(1-v)**3,io=v=>v<.5?4*v**3:1-(-2*v+2)**3/2,geri=v=>1+1.9*(v-1)**3+.9*(v-1)**2,mix=(a,b,p)=>a+(b-a)*p;
 x.textBaseline='alphabetic';x.globalAlpha=1;x.shadowColor='transparent';kutu(0,0,1080,1920,KO);
 // arkada soluk yıldız (durağan: hareket ederse sıkıştırmada bozuluyor)
 x.save();x.translate(540,960);x.rotate(.4);x.strokeStyle='rgba(53,214,212,.09)';x.lineWidth=90;x.strokeRect(-620,-620,1240,1240);x.rotate(Math.PI/4);x.strokeRect(-620,-620,1240,1240);x.restore();
 const W=936,H=1040,CY=940,top=io(s(VB-.5,VB+.1)); // 0 yelpaze, 1 deste
 const kart=(l,i,o)=>{x.save();x.translate(o.x,o.y);x.rotate(o.r);x.scale(o.s,o.s);x.translate(-W/2,-H/2);x.shadowColor='rgba(0,20,24,.45)';x.shadowBlur=36*o.s;x.shadowOffsetY=14*o.s;kutu(0,0,W,H,'#fff',44);x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0;
  const T0=VB+i*ad,p=cl((t-T0+.6)/(ad+1));foto(l,0,0,W,680,[44,44,0,0],mix(1.02,1.1,p),i%2?mix(.7,.35,p):mix(.3,.65,p));
  const y=(a,yy,h,c)=>{const v=i&&o.on?out(s(T0+a,T0+a+.4)):1;x.save();x.beginPath();x.rect(0,yy-h,W,h*1.36);x.clip();x.translate(0,(1-v)*h*1.4);c();x.restore()};
  if(!d.gizli)rozet(l,36,36,40);y(.02,816,104,()=>Y(ana(l),44,816,{w:800,s:122,c:'#006d78',ls:-.035,m:850}));y(.1,898,56,()=>Y(l.mah+', '+l.ilce,48,898,{w:700,s:58,m:846,min:36}));y(.18,976,50,()=>Y(l.oz,48,976,{w:500,s:52,c:'#43524f',m:846,min:34}));
  if(o.g){kutu(0,0,W,H,`rgba(7,54,60,${o.g})`,44)}x.restore()};
 // destedeki yer: 0 en üst, 1 ve 2 arkada
 const yer=q=>({x:540,y:CY+Math.min(q,2)*78,s:1-Math.min(q,2)*.07,r:0,g:cl(q)*.28});
 const c=cl(Math.floor((t-VB+.12)/ad),0,n-1),a0=VB+c*ad-.12,g=c?s(a0,a0+.52):1; // c üstteki kart
 for(let j=Math.min(n-1,c+3);j>=c;j--){const q=Math.min(3,j-c+(1-geri(g))),o=yer(cl(q,-.04,3));if(j-c>2)continue;
  if(c==0){if(j>2&&top<1)continue;const f=[{x:540,y:1160,r:-.03},{x:300,y:1130,r:-.2},{x:780,y:1140,r:.17}][j]||{x:540,y:1160,r:0},v=out(s(-.5-j*.05,.35+j*.12)),w=Math.sin(t*1.6+j*2)*.012;o.x=mix(f.x,o.x,top);o.y=mix(f.y+(1-v)*160,o.y,top);o.r=mix(f.r*v+w,0,top);o.s=mix(.56,o.s,top);o.g*=top}
  o.on=j==c;if(j<n)kart(L[j],j,o)}
 // giden kart sola savrulur
 if(c&&g<1){const p=g*g*(1.6-.6*g);kart(L[c-1],c-1,{x:540-1350*p,y:CY-70*Math.sin(p*3)+120*p,s:1,r:-.32*p})}
 // üst yazı
 if(top<1){x.globalAlpha=1-cl(top*2);const u=-160*top;Y('Haftalık',68,470+u,{w:800,s:172,c:'#fff',ls:-.04});Y('Vitrin',68,630+u,{w:800,s:172,c:AC,ls:-.04});Y(d.say+' güncel ilan'+(d.tarih?', '+d.tarih:''),74,712+u,{w:600,s:48,c:'#cfe9ea',m:930});x.globalAlpha=1}
 if(top>.4){x.globalAlpha=cl((top-.4)/.6);Y('Haftalık Vitrin',70,300,{w:800,s:76,c:'#fff',ls:-.03,m:d.logo?650:930});for(let i=0;i<n;i++){const w=(W-(n-1)*8)/n,xx=72+i*(w+8);kutu(xx,348,w,10,'rgba(255,255,255,.22)',5);const v=cl((t-VB-i*ad)/ad);if(v>0)kutu(xx,348,Math.max(10,w*v),10,AC,5)}x.globalAlpha=1}
 logo(1008,226);
 x.globalAlpha=top;Y(d.tel||d.ad,540,1692,{w:800,s:74,c:'#fff',al:'center'});x.globalAlpha=1;
 if(t>=son)kapanisCiz(x,t-son,d,d.say+' güncel ilan','Haftalık Vitrin')}
