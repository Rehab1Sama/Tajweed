/* شهادة مختبر التجويد — بسيطة رسمية بورود هادئة — Canvas 2000×1414 */
(function(){
var W=2000,H=1414,FT='CertAmiri',FB='CertCairo',FQ='CertAmiri';
var NAVY='#2b376e',NAVY2='#4a5180',GOLD='#bf9b55',GOLD2='#e6d3a6',GOLD3='#a07f3d',GRAY='#8d8fa3',ROSE='#e3a7b6',ROSE2='#f6dde3',ROSED='#c98799',SAGE='#b9cdb9',SAGE2='#93ae97';
function ar(n){n=String(n).replace(/\.0+$/,'');return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];}).replace('.', '٫');}
function lg(ctx,x0,y0,x1,y1,st){var g=ctx.createLinearGradient(x0,y0,x1,y1);st.forEach(function(s,i){g.addColorStop(i/(st.length-1),s);});return g;}
function leaf(ctx,x,y,len,ang){ctx.save();ctx.translate(x,y);ctx.rotate(ang);
  var g=ctx.createLinearGradient(0,-len*.2,0,len*.2);g.addColorStop(0,'#dbe7db');g.addColorStop(1,SAGE2);ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(len*.25,-len*.3,len*.7,-len*.26,len,0);ctx.bezierCurveTo(len*.7,len*.26,len*.25,len*.3,0,0);ctx.fill();
  ctx.strokeStyle='rgba(120,150,125,.5)';ctx.lineWidth=Math.max(1,len*.02);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.moveTo(len*.06,0);ctx.quadraticCurveTo(len*.5,-len*.04,len*.9,0);ctx.stroke();ctx.restore();}
function petal(ctx,ang,dist,w,h,c1,c2,line){ctx.save();ctx.rotate(ang);var g=ctx.createLinearGradient(0,dist-h*.2,0,dist+h);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-w*.55,dist);ctx.bezierCurveTo(-w*.95,dist+h*.55,-w*.45,dist+h,0,dist+h*.92);ctx.bezierCurveTo(w*.45,dist+h,w*.95,dist+h*.55,w*.55,dist);ctx.quadraticCurveTo(0,dist+h*.22,-w*.55,dist);ctx.closePath();ctx.fill();
  ctx.strokeStyle=line;ctx.lineWidth=Math.max(1.2,w*.045);ctx.stroke();ctx.restore();}
function rose(ctx,x,y,r,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);
  for(var i=0;i<6;i++)petal(ctx,i*Math.PI/3+.25,r*.18,r*.95,r*.85,'#fff6f8',ROSE2,'rgba(201,135,153,.7)');
  for(var j=0;j<5;j++)petal(ctx,j*Math.PI*2/5+.9,r*.08,r*.7,r*.6,'#fff',ROSE2,'rgba(201,135,153,.75)');
  var g=ctx.createRadialGradient(0,-r*.05,1,0,0,r*.36);g.addColorStop(0,ROSE);g.addColorStop(1,'#f2cbd5');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,r*.34,r*.3,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(190,120,140,.85)';ctx.lineWidth=r*.04;ctx.lineCap='round';
  ctx.beginPath();ctx.arc(0,r*.02,r*.26,Math.PI*1.05,Math.PI*1.95);ctx.stroke();
  ctx.beginPath();ctx.arc(-r*.03,r*.02,r*.16,Math.PI*.1,Math.PI*1.3);ctx.stroke();
  ctx.beginPath();ctx.arc(r*.04,0,r*.08,Math.PI*1.2,Math.PI*2.6);ctx.stroke();
  ctx.restore();}
function bud(ctx,x,y,r,ang){ctx.save();ctx.translate(x,y);ctx.rotate(ang);
  leaf(ctx,0,0,r*1.1,-.5);leaf(ctx,0,0,r*1.1,.5);
  var g=ctx.createLinearGradient(0,-r,0,r);g.addColorStop(0,'#fff');g.addColorStop(1,ROSE);ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(r*.2,0);ctx.bezierCurveTo(r*.3,-r*.55,r*1.2,-r*.45,r*1.35,0);ctx.bezierCurveTo(r*1.2,r*.45,r*.3,r*.55,r*.2,0);ctx.fill();ctx.strokeStyle='rgba(201,135,153,.7)';ctx.lineWidth=1.6;ctx.stroke();ctx.restore();}
function blossom(ctx,x,y,r){ctx.save();ctx.translate(x,y);for(var i=0;i<5;i++){ctx.save();ctx.rotate(i*Math.PI*2/5);ctx.fillStyle='#fff';ctx.strokeStyle='rgba(191,155,85,.8)';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(0,-r*.55,r*.32,r*.5,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore();}
  ctx.fillStyle=GOLD;ctx.beginPath();ctx.arc(0,0,r*.22,0,Math.PI*2);ctx.fill();ctx.restore();}
/* غصن زخرفي على مسار منحنٍ */
function spray(ctx,pts,leaves,s){ctx.save();ctx.strokeStyle=SAGE2;ctx.lineWidth=3*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);ctx.bezierCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1],pts[3][0],pts[3][1]);ctx.stroke();
  leaves.forEach(function(L){var t=L[0],u=1-t;var x=u*u*u*pts[0][0]+3*u*u*t*pts[1][0]+3*u*t*t*pts[2][0]+t*t*t*pts[3][0],y=u*u*u*pts[0][1]+3*u*u*t*pts[1][1]+3*u*t*t*pts[2][1]+t*t*t*pts[3][1];
    if(L[1]==='leaf')leaf(ctx,x,y,L[2]*s,L[3]);else if(L[1]==='bud')bud(ctx,x,y,L[2]*s,L[3]);else if(L[1]==='bl')blossom(ctx,x,y,L[2]*s);});ctx.restore();}

function sprig(ctx,x,y,s,sx,sy){ctx.save();ctx.translate(x,y);ctx.scale(sx*s,sy*s);ctx.globalAlpha=.95;
  spray(ctx,[[0,0],[-120,-20],[-250,-10],[-360,-60]],[[.2,'leaf',60,-2.4],[.38,'leaf',54,2.2],[.58,'leaf',50,-2.5],[.75,'bl',16],[.97,'bud',30,3.3]],1);
  spray(ctx,[[0,0],[20,-120],[10,-240],[60,-330]],[[.22,'leaf',58,-1.0],[.42,'leaf',52,-2.3],[.62,'leaf',48,-.9],[.8,'bl',15],[.98,'bud',28,-1.3]],1);
  leaf(ctx,0,0,80,-2.0);leaf(ctx,0,0,74,-1.2);leaf(ctx,0,0,70,-2.7);
  rose(ctx,-40,-38,58,.4);rose(ctx,-130,-8,34,1.1);rose(ctx,-6,-125,32,-.3);blossom(ctx,-95,-80,14);
  ctx.restore();}
function text(ctx,t,x,y,font,fill,maxW,align){ctx.font=font;ctx.fillStyle=fill;ctx.textAlign=align||'center';ctx.textBaseline='alphabetic';ctx.direction='rtl';
  if(maxW){var fs=+font.match(/(\d+)px/)[1];while(ctx.measureText(t).width>maxW&&fs>20){fs-=2;ctx.font=font.replace(/\d+px/,fs+'px');}}ctx.fillText(t,x,y);return ctx.measureText(t).width;}
/* سطر بأجزاء مختلفة الألوان، يُكتب من اليمين لليسار ويتوسَّط */
function rich(ctx,parts,cx,y){var tot=0;parts.forEach(function(p){ctx.font=p[1];p.w=ctx.measureText(p[0]).width;tot+=p.w;});
  var x=cx+tot/2;ctx.textAlign='right';ctx.textBaseline='alphabetic';ctx.direction='rtl';parts.forEach(function(p){ctx.font=p[1];ctx.fillStyle=p[2];ctx.fillText(p[0],x,y);x-=p.w;});}
window.drawCertificate=function(canvas,o,logo,title){canvas.width=W;canvas.height=H;var ctx=canvas.getContext('2d');
  ctx.fillStyle='#fbfaf7';ctx.fillRect(0,0,W,H);
  var g=ctx.createRadialGradient(W/2,H/2,200,W/2,H/2,W*.7);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#f4f1ea');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  // إطار رفيع: ذهبي ثم بنفسجي فاتح كالشهادات الرسمية
  var m=56;ctx.strokeStyle=lg(ctx,0,0,W,H,[GOLD3,GOLD2,GOLD,GOLD2,GOLD3]);ctx.lineWidth=5;ctx.strokeRect(m,m,W-2*m,H-2*m);
  ctx.lineWidth=1.5;ctx.strokeRect(m+14,m+14,W-2*m-28,H-2*m-28);
  ctx.strokeStyle='#d9d6ea';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(m+120,m+44);ctx.lineTo(W-m-120,m+44);ctx.moveTo(m+120,H-m-44);ctx.lineTo(W-m-120,H-m-44);ctx.stroke();
  // ورود هادئة في زاويتين متقابلتين
  sprig(ctx,W-m-70,H-m-70,1.1,1,1);sprig(ctx,W-m-70,m+70,.8,1,-1);
  var cx=W/2;
  if(logo){var lh=150,lw=lh*logo.width/logo.height;ctx.drawImage(logo,m+70,m+80,lw,lh);}
  // العنوان بخط الثلث (صورة جاهزة)
  if(title){var tw=940,th=tw*title.height/title.width;ctx.drawImage(title,cx-tw/2,150,tw,th);}
  // البيت الأول من باب التجويد تحت العنوان
  var vy=445;text(ctx,'وَالأَخْذُ بِالتَّجْوِيدِ حَتْمٌ لاَزِمُ',cx+235,vy,'400 42px '+FQ,GOLD3,440);text(ctx,'مَنْ لَمْ يُجَوِّدِ الْقُرَآنَ آثِمُ',cx-235,vy,'400 42px '+FQ,GOLD3,440);
  ctx.fillStyle=GOLD;ctx.beginPath();ctx.arc(cx,vy-13,4.5,0,Math.PI*2);ctx.fill();
  ctx.save();var dy=500;ctx.strokeStyle=lg(ctx,cx-260,0,cx+260,0,['rgba(191,155,85,0)',GOLD,GOLD2,GOLD,'rgba(191,155,85,0)']);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-260,dy);ctx.lineTo(cx+260,dy);ctx.stroke();
  ctx.fillStyle=GOLD;ctx.beginPath();ctx.moveTo(cx,dy-9);ctx.lineTo(cx+9,dy);ctx.lineTo(cx,dy+9);ctx.lineTo(cx-9,dy);ctx.closePath();ctx.fill();ctx.restore();
  text(ctx,'تتقدم سَنا الآي بجزيل الشكر للطالبة:',cx,605,'400 48px '+FB,NAVY);
  text(ctx,o.name||'',cx,735,'700 90px '+FB,GOLD3,1300);
  rich(ctx,[['على حضورها دورة التجويد ','400 48px '+FB,NAVY2],['المستوى '+(o.level||'الأول'),'700 48px '+FB,NAVY],['،','400 48px '+FB,NAVY2]],cx,855);
  rich(ctx,[['وحصولها على نسبة: ','400 48px '+FB,NAVY2],[ar(o.pct)+'٪','700 56px '+FQ,GOLD3]],cx,940);
  text(ctx,'سائلين الله أن يتقبل منها وينفع بعلمها',cx,1065,'400 44px '+FB,GRAY);
  var d=o.date?new Date(o.date):new Date();
  var hij=o.hijri||d.toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-arab',{day:'numeric',month:'long',year:'numeric'});
  text(ctx,'حُررت بتاريخ',m+300,1185,'400 32px '+FB,GRAY);
  ctx.save();ctx.strokeStyle=GOLD2;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(m+190,1203);ctx.lineTo(m+410,1203);ctx.stroke();ctx.restore();text(ctx,hij,m+300,1245,'700 34px '+FB,NAVY2);
  return canvas;};
})();
