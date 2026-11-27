/* ---------- EP.06 주판봇의 고전 머신러닝 : 장면 (si = 대사 번호, f = 대사 안 진행도 0~1, T = 파트 안 초) ---------- */
const fmt=(v,n=3)=>Number(v).toFixed(n);
const BEAD="#D2603C",WOOD="#8B5A2B";
const NWf=()=>W<560;

/* 3D 공간: 축 x·y·z 0~10, 바닥 격자. o.cx/cy로 화면 위치, o.S로 크기 */
function space(T,o={}){const NW=NWf(),S=o.S||(NW?Math.min(W*.052,H*.05):Math.min(W*.042,H*.058)),
  pr=cam3(o.cx??W*.5,o.cy??H*.6,S,T,{center:o.center||[5,3.6,5],pit:o.pit??-.36,yaw:o.yaw??.18,dist:o.dist||70});
  axesR(pr,o.L||[10,8,10],{names:o.names,ticks:o.ticks,ns:NW?12:14});pr.S=S;return pr}
/* 점 하나 (깊이 순서는 drawPts가 맞춤) */
function dot(p,col,r,o={}){c.globalAlpha=o.al??1;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fillStyle=col;c.fill();if(o.ring!==false){c.strokeStyle=o.edge||C.bg;c.lineWidth=1;c.stroke()}c.globalAlpha=1}
function drawPts(pr,pts,colOf,o={}){const P=pts.map((v,i)=>[pr(...v),i]).sort((a,b)=>a[0][2]-b[0][2]);const r=o.r||(NWf()?2.6:3.6);
  P.forEach(([p,i])=>dot(p,colOf(i),o.rOf?o.rOf(i):r,{al:o.alOf?o.alOf(i):1}))}
function ringAt(p,col,r,lw=2.4){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(p[0],p[1],r,0,7);c.stroke()}
function cross(p,col,s=9){c.lineCap="round";c.strokeStyle=C.bg;c.lineWidth=6;c.beginPath();c.moveTo(p[0]-s,p[1]-s);c.lineTo(p[0]+s,p[1]+s);c.moveTo(p[0]+s,p[1]-s);c.lineTo(p[0]-s,p[1]+s);c.stroke();
  c.strokeStyle=col;c.lineWidth=3.4;c.stroke();c.lineCap="butt"}
/* 평면 n·x + d = 0 을 상자 [0,B]³ 안에서 자른 다각형 */
function planePoly(n,d,B=10){const E=[];const V=[[0,0,0],[B,0,0],[0,B,0],[0,0,B],[B,B,0],[B,0,B],[0,B,B],[B,B,B]];
  const edges=[[0,1],[0,2],[0,3],[1,4],[1,5],[2,4],[2,6],[3,5],[3,6],[4,7],[5,7],[6,7]];
  edges.forEach(([a,b])=>{const A=V[a],Bv=V[b],fa=n[0]*A[0]+n[1]*A[1]+n[2]*A[2]+d,fb=n[0]*Bv[0]+n[1]*Bv[1]+n[2]*Bv[2]+d;if((fa<=0&&fb>0)||(fa>0&&fb<=0)){const t=fa/(fa-fb);E.push(A.map((v,k)=>v+(Bv[k]-v)*t))}});
  if(E.length<3)return[];const m=[0,1,2].map(k=>E.reduce((s,p)=>s+p[k],0)/E.length);
  const u=norm3(cross3(n,Math.abs(n[1])<.9?[0,1,0]:[1,0,0])),w=cross3(n,u);
  return E.sort((p,q)=>Math.atan2(dot3(sub3(p,m),w),dot3(sub3(p,m),u))-Math.atan2(dot3(sub3(q,m),w),dot3(sub3(q,m),u)))}
const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub3=(a,b)=>a.map((v,i)=>v-b[i]),add3=(a,b)=>a.map((v,i)=>v+b[i]),mul3=(a,k)=>a.map(v=>v*k),
  cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm3=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
function fillPoly(pr,poly,col,al=.18,o={}){if(poly.length<3)return;c.save();c.globalAlpha=al;c.fillStyle=col;c.beginPath();poly.forEach((v,i)=>{const p=pr(...v);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.closePath();c.fill();
  c.globalAlpha=o.lal??Math.min(1,al*4);c.strokeStyle=col;c.lineWidth=o.lw||1.6;if(o.dash)c.setLineDash([6,5]);c.stroke();c.restore()}
/* 화면 반지름: 3D 길이 r을 그 점에서 몇 픽셀로 보이는지 */
const scrR=(pr,v,r)=>{const a=pr(...v),b=pr(v[0],v[1]+r,v[2]);return Math.hypot(a[0]-b[0],a[1]-b[1])};

/* ---- 1·10 파트: 3D 주판 (다섯 줄 = 다섯 방법) ---- */
const RODS=[["SVM","3 / 80"],["KNN",fmt(D.knn.best_test_acc)],["K-means",`${D.kmeans.hit_best} / 20`],["PCA",fmt(D.pca.keep2)],["편향·분산",fmt(D.bias_variance.best_total)]];
function abacus(T,si,f,o={}){const NW=NWf(),pr=space(T,{L:[10,9,10],center:[5,4.4,5],yaw:.16,pit:-.22,cy:H*.62,S:NW?Math.min(W*.06,H*.052):Math.min(W*.05,H*.06),...o.cam}),z=5,bar=5.8;
  const fr=(a,b,col,lw)=>line3(pr,a,b,col,lw);
  /* 나무 틀 */
  [[[0,0,z],[10,0,z]],[[0,8.6,z],[10,8.6,z]],[[0,0,z],[0,8.6,z]],[[10,0,z],[10,8.6,z]]].forEach(([a,b])=>fr(a,b,WOOD,NW?5:7));fr([0,bar,z],[10,bar,z],WOOD,NW?4:5);
  RODS.forEach(([nm,val],j)=>{const x=1+j*2;line3(pr,[x,0,z],[x,8.6,z],C.mute,1.6);
    const flick=o.flick?o.flick(j):0;            /* 0 → 1 : 알이 가름대 쪽으로 튕겨 감 */
    const ys=[.75,1.55,2.35,3.15].map((y,k)=>y+flick*(k>=2?(bar-.4-(3-k)*.8)-y:0)),up=7.6-flick*1.0;
    [...ys,up].forEach(y=>{const p=pr(x,y,z),r=scrR(pr,[x,y,z],.36);c.beginPath();c.ellipse(p[0],p[1],r*1.55,r*.95,0,0,7);c.fillStyle=BEAD;c.fill();c.strokeStyle="#2E2A24";c.lineWidth=1.4;c.stroke()});
    if(o.names)lab3(pr,[x,NW&&j%2?-2:-.9,z],nm,{s:NW?10:13,w:800,col:C.ink,al:o.names(j)});
    if(o.vals){const a=o.vals(j);if(a>0)lab3(pr,[x,j%2?9.5:(NW?11.3:10.7),z],val,{badge:1,s:NW?10:13,col:C.sum,al:a})}});
  return pr}
function scIntro(si,f,T){const fl=j=>si===0?0:si===1?ease(f*3-j*.4):1;
  abacus(T,si,f,{flick:fl,names:j=>si>=2?ease((si===2?f*3:3)-j*.35):0,vals:j=>si>=3?ease(f*4-j*.5):0});
  if(si===0)badge("딸깍! 사람이 처음 쓴 계산기 — 주판",W/2,24,{s:NWf()?12:14,col:C.sum,al:ease(f*3)});
  if(si===2)badge("고전 머신러닝 다섯 가지",W/2,24,{s:NWf()?12:14,col:C.sum,al:ease(f*3)})}

/* ---- 2 파트: SVM ---- */
const SV=D.svm,SVP=[...SV.bead,...SV.marble],SVL=SVP.map((_,i)=>i<SV.bead.length?0:1);
const mean3=a=>[0,1,2].map(k=>a.reduce((s,p)=>s+p[k],0)/a.length),SVM_M=mean3(SVP);
function scSVM(si,f,T){const NW=NWf(),pr=space(T,{names:["지름","무게","광택"],yaw:-.75,pit:-.3}),w=SV.w,b=SV.b,sup=new Set(SV.support_idx);
  if(si===1){for(let k=0;k<3;k++){const a=T*.7+k*2.1,n=norm3([w[0]+.25*Math.cos(a),w[1]+.25*Math.sin(a*1.3),w[2]+.2*Math.sin(a)]);fillPoly(pr,planePoly(n,-dot3(n,SVM_M)),C.mute,.07,{lal:.5})}}
  if(si>=2)fillPoly(pr,planePoly(w,b),C.sum,.12*ease(si===2?f*2:1)+.02);
  if(si>=3){const a=si===3?ease(f*2):1;fillPoly(pr,planePoly(w,b-1),C.plain,.05*a,{dash:1,lal:.8*a});fillPoly(pr,planePoly(w,b+1),C.drop,.05*a,{dash:1,lal:.8*a})}
  if(si>=5){const ws=SV.soft.w,bs=SV.soft.b,a=ease(f*2);fillPoly(pr,planePoly(ws,bs-1),C.cyan,.03*a,{dash:1,lal:.7*a});fillPoly(pr,planePoly(ws,bs+1),C.cyan,.03*a,{dash:1,lal:.7*a})}
  drawPts(pr,SVP,i=>SVL[i]?C.drop:C.plain,{r:NW?3.4:5,alOf:i=>si>=4&&!sup.has(i)?.3:1});
  if(si>=4)SV.support_idx.forEach(i=>ringAt(pr(...SVP[i]),C.sum,NW?7:10,2.6));
  const L=NW?[W/2,H-14]:[W-16,26],al=NW?"center":"right";
  txt("● 주판알 40   ● 유리구슬 40",NW?W/2:16,NW?18:24,{a:NW?"center":"left",s:NW?10:12,w:700,col:C.mute});
  if(si>=3&&si<5)badge(`여백 ${fmt(SV.margin)}`,NW?W/2:W-110,NW?H-38:54,{s:NW?12:15,col:C.sum,al:ease(f*3)});
  if(si===4)badge(`판을 정한 알 ${SV.n_support} / 80`,NW?W/2:W-110,NW?H-14:86,{s:NW?12:15,col:C.sum,al:ease(f*3)});
  if(si>=5){badge(`부드러운 여백 ${fmt(SV.soft.margin)} · 서포트 ${SV.soft.n_support}알`,NW?W/2:W-150,NW?H-14:54,{s:NW?11:14,col:C.cyan,al:ease(f*3)})}}

/* ---- 3 파트: 커널 (바닥 고리를 들어 올리기) ---- */
const KR=D.kernel,KS=1.55,KH=.75;
function scKernel(si,f,T){const NW=NWf(),lift=si<2?0:si===2?ease(f*1.4):1,
  pr=space(T,{names:["x","높이 x²+z²","z"],L:[10,7,10],center:[5,2.4,5],yaw:.66,pit:-.42});
  const P=KR.ring.map(([x,z])=>[5+KS*x,KH*(x*x+z*z)*lift,5+KS*z]);
  if(si===1){/* 바닥에 직선 하나 */const [a,bz]=KR.flat_w,b0=KR.flat_b,pts=[];for(const x of [-3.2,3.2]){const z=-(a*x+b0)/bz;pts.push([5+KS*x,0,5+KS*z])}
    line3(pr,pts[0],pts[1],C.sum,3.4);badge(`바닥 직선 하나 → ${fmt(KR.flat_acc)}`,W/2,NW?H-16:28,{s:NW?12:14,col:C.sum,al:ease(f*3)})}
  if(si>=3){const h=KH*KR.lift_plane_height,a=ease(f*2);fillPoly(pr,[[0,h,0],[10,h,0],[10,h,10],[0,h,10]],C.sum,.16*a+.02);
    badge(`들어 올린 뒤 평평한 판 하나 → ${fmt(KR.lifted_acc)}`,W/2,NW?H-16:28,{s:NW?11:14,col:C.sum,al:a})}
  if(si>=2&&lift<1)P.forEach((p,i)=>{if(i%6===0)line3(pr,[p[0],0,p[2]],p,C.grid,1)});
  drawPts(pr,P,i=>KR.label[i]?C.drop:C.plain,{r:NW?2.4:3.2});
  if(si===0)txt("● 안쪽 주판알 120   ● 바깥 유리구슬 120",W/2,NW?H-12:24,{a:"center",s:NW?10:12,w:700,col:C.mute})}

/* ---- 4 파트: KNN ---- */
const KN=D.knn,KD=KN.train_pts.map(p=>Math.hypot(...p.map((v,k)=>v-KN.new[k]))),KO=KD.map((d,i)=>i).sort((a,b)=>KD[a]-KD[b]);
function scKNN(si,f,T){const NW=NWf(),wide=W>=720,k=[0,5,1,15][si],
  pr=space(T,{cx:wide?W*.31:W*.5,cy:wide?H*.6:H*.5,S:wide?Math.min(W*.03,H*.055):(NW?Math.min(W*.045,H*.042):Math.min(W*.04,H*.048))});
  const near=new Set(KO.slice(0,k)),r=k?KD[KO[k-1]]:0;
  if(k){const p=pr(...KN.new),R0=scrR(pr,KN.new,r)*ease(f*2.5);c.globalAlpha=.13;c.fillStyle=C.sum;c.beginPath();c.arc(p[0],p[1],R0,0,7);c.fill();c.globalAlpha=1;ringAt(p,C.sum,R0,1.6)}
  drawPts(pr,KN.train_pts,i=>KN.train_label[i]?C.drop:C.plain,{alOf:i=>k&&!near.has(i)?.25:1,rOf:i=>near.has(i)?(NW?4:5):(NW?2.4:3)});
  const q=pr(...KN.new);c.save();c.translate(q[0],q[1]);c.fillStyle="#fff";c.strokeStyle=C.sum;c.lineWidth=2.4;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr2=i%2?5:12;c.lineTo(rr2*Math.cos(a),rr2*Math.sin(a))}c.closePath();c.fill();c.stroke();c.restore();
  if(k){const v=KN.votes[String(k)];badge(`이웃 ${k}알 · 주판알 ${v.bead} : 구슬 ${v.marble}`,wide?W*.31:W/2,22,{s:NW?11:14,col:C.sum,al:ease(f*3)})}
  else badge("새 알 하나 — 주판알? 구슬?",wide?W*.31:W/2,22,{s:NW?11:14,col:C.sum,al:ease(f*3)});
  if(si>=2){/* k에 따른 정확도 */const x=wide?W*.6:W*.52,y=wide?40:H*.62,w=wide?W*.38:W*.46,h=wide?H-70:H*.36;
    const m=chart(x,y,w,h,{xr:[1,61],yr:[.84,1.01],xt:wide?[1,15,31,61]:[1,15,61],yt:[.85,.9,.95,1],yf:t=>t.toFixed(2),title:wide?"k에 따른 정확도":"정확도",pl:34});
    pline(m,KN.ks,KN.train_acc,C.mute,1.6,{dash:1});pline(m,KN.ks,KN.test_acc,C.sum,2.4);
    const mark=(kk,v,col,lab,dy)=>{const X=m.X(kk),Y=m.Y(v);c.beginPath();c.arc(X,Y,5,0,7);c.fillStyle=col;c.fill();txt(lab,X+(kk>40?-6:6),Y+dy,{a:kk>40?"right":"left",s:NW?9:11,mono:1,w:800,col})};
    mark(1,KN.k1_test_acc,C.plain,`k=1 ${fmt(KN.k1_test_acc)}`,14);if(si>=3)mark(15,KN.best_test_acc,C.sum,`k=15 ${fmt(KN.best_test_acc)}`,-8);
    if(wide){txt("— 처음 보는 알 80개",x+w-10,y+h-30,{a:"right",s:10,w:700,col:C.sum});txt("- - 학습 알",x+w-10,y+h-44,{a:"right",s:10,w:700,col:C.mute})}}}

/* ---- 5 파트: K-means ---- */
const KM=D.kmeans,KCOL=()=>[C.plain,C.drop,C.Y];
const nearest=(p,cs)=>{let b=0,bd=1e9;cs.forEach((q,j)=>{const d=dot3(sub3(p,q),sub3(p,q));if(d<bd){bd=d;b=j}});return b};
function scKmeans(si,f,T){const NW=NWf(),wide=W>=720&&si===3,n=KM.path.length-1,step=si<2?0:si===2?Math.min(n,Math.floor(f*1.25*(n+1))):n,cs=KM.path[step],col=KCOL();
  const pr=space(T,{cx:wide?W*.33:W*.5,S:wide?Math.min(W*.032,H*.055):undefined});
  if(si>=2)for(let j=0;j<3;j++)path3(pr,KM.path.slice(0,step+1).map(p=>p[j]),col[j],1.8,1,{dash:1,al:.8});
  drawPts(pr,KM.points,i=>si===0?C.off:col[nearest(KM.points[i],cs)]);
  cs.forEach((q,j)=>cross(pr(...q),col[j],NW?7:10));
  const tag=si===0?"중심 셋을 아무 데나":si===1?"가까운 중심에 붙이기":`옮긴 횟수 ${step} · 거리² 합 ${KM.inertia[Math.min(step,KM.inertia.length-1)].toLocaleString("en-US",{minimumFractionDigits:1})}`;
  if(si<3)badge(tag,W/2,22,{s:NW?11:14,col:C.sum});
  if(si===3){/* 무작위 시작 20번 */const x=wide?W*.62:14,y=wide?40:H*.66,w=wide?W*.36:W-28,h=wide?H-80:H*.3,R0=KM.random_starts,mx=Math.max(...R0);panel(x,y,w,h);
    txt(NW?"무작위 시작 20번":"무작위 시작 20번 · 거리² 합",x+10,y+17,{s:12,w:800});const bw=(w-20)/20;
    R0.forEach((v,i)=>{const hh=(h-44)*v/mx*ease(f*2-i*.04),bad=v>KM.random_starts.reduce((a,b)=>Math.min(a,b))*1.01;c.fillStyle=bad?C.plain:C.sum;c.fillRect(x+10+i*bw+1,y+h-14-hh,bw-2,hh)});
    txt(`같은 답 ${KM.hit_best}번 · 엉뚱한 답 ${20-KM.hit_best}번 (${KM.worst_over_best}배)`,x+w/2,y+h-2,{a:"center",s:NW?9:11,w:700,col:C.mute})}}

/* ---- 6 파트: PCA ---- */
const PC=D.pca,PM=PC.mean,PV=PC.components,PPROJ=PC.points.map(p=>PV.map(v=>dot3(sub3(p,PM),v))),PSD=[0,1,2].map(k=>Math.sqrt(PPROJ.reduce((s,a)=>s+a[k]*a[k],0)/PPROJ.length));
function scPCA(si,f,T){const NW=NWf(),wide=W>=720&&si===3,pr=space(T,{cx:wide?W*.34:W*.5,S:wide?Math.min(W*.032,H*.055):undefined,yaw:-.6,pit:-.75,cy:H*.5}),flat=si===3?ease(f*2):0;
  const pts=PC.points.map((p,i)=>flat?add3(p,mul3(PV[2],-PPROJ[i][2]*flat)):p);
  if(si===3){const a=PSD[0]*2.6,b=PSD[1]*2.6,cn=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([u,v])=>add3(PM,add3(mul3(PV[0],u*a),mul3(PV[1],v*b))));fillPoly(pr,cn,C.vio,.1*flat+.02)}
  drawPts(pr,pts,()=>C.cyan,{});
  if(si>=1){const a=si===1?ease(f*2):1;arrow3(pr,PM,add3(PM,mul3(PV[0],PSD[0]*2.4*a)),C.sum,3.4,{head:12});arrow3(pr,PM,add3(PM,mul3(PV[1],PSD[1]*2.4*a)),C.vio,3,{head:10});
    if(si>=2)arrow3(pr,PM,add3(PM,mul3(PV[2],PSD[2]*2.4+.4)),C.off,2.4,{head:8});
    lab3(pr,add3(PM,mul3(PV[0],PSD[0]*2.4+.6)),"PC1",{s:13,col:C.sum,al:a});lab3(pr,add3(PM,mul3(PV[1],PSD[1]*2.4+.6)),"PC2",{s:13,col:C.vio,al:a})}
  if(si===2){const x=NW?14:W-230,y=NW?H-58:40,w=NW?W-28:214;panel(x,y,w,48);let xx=x+10;[[PC.ratio[0],C.sum,"PC1"],[PC.ratio[1],C.vio,"PC2"],[PC.ratio[2],C.off,"PC3"]].forEach(([v,col])=>{const ww=(w-20)*v*ease(f*2);c.fillStyle=col;c.fillRect(xx,y+10,ww,12);xx+=ww});
    txt(`PC1 ${fmt(PC.ratio[0])} · PC2 ${fmt(PC.ratio[1])} · PC3 ${fmt(PC.ratio[2])}`,x+w/2,y+40,{a:"center",s:NW?10:11,mono:1,w:700})}
  if(si===3){badge(`축 2개만 남기면 ${fmt(PC.keep2)}`,wide?W*.34:W/2,22,{s:NW?12:14,col:C.sum,al:flat});
    if(wide){const x=W*.64,y=40,w=W*.34,h=H-80;const m=chart(x,y,w,h,{xr:[-6,6],yr:[-3,3],xt:[-6,0,6],yt:[-3,0,3],title:"바닥에 비친 그림자 (PC1, PC2)",tcol:C.vio});
      PC.proj2.forEach(([u,v])=>{c.beginPath();c.arc(m.X(u),m.Y(v),2.6,0,7);c.fillStyle=C.cyan;c.globalAlpha=flat;c.fill();c.globalAlpha=1})}}}

/* ---- 7 파트: 편향과 분산 (주판봇 차례) ---- */
const BV=D.bias_variance;
function scBV(si,f,T){const NW=NWf();
  if(si<=2){const m=chart(14,30,W-28,H-44,{xr:[0,1],yr:[-2,2],xt:[0,.5,1],yt:[-2,-1,0,1,2],xf:t=>String(t),title:"주판알 소리 크기 (예시) · 같은 간격 15곳에서 잼",pl:30});
    pline(m,BV.xgrid,BV.truth,C.mute,1.6,{dash:1});
    const clip=a=>a.map(v=>Math.max(-2,Math.min(2,v)));
    if(si>=1)pline(m,BV.xgrid,clip(BV.one_fit["1"]),C.plain,2.6,{al:si===1?ease(f*2):.5});
    if(si>=2){c.save();c.beginPath();c.rect(m.bx,m.by,m.bw,m.bh);c.clip();pline(m,BV.xgrid,BV.one_fit["12"],C.drop,2.6,{al:ease(f*2)});c.restore()}
    BV.sample_x.forEach((x,i)=>{c.beginPath();c.arc(m.X(x),m.Y(BV.sample_y[i]),NW?3.5:5,0,7);c.fillStyle=C.sum;c.fill()});
    if(si===1)badge(`차수 1 · 새 소리 오차 ${fmt(BV.total[0])}`,W/2,H-34,{s:NW?11:14,col:C.plain,al:ease(f*3)});
    if(si===2)badge("차수 12 · 점을 하나도 안 놓침",W/2,H-34,{s:NW?11:14,col:C.drop,al:ease(f*3)});
    txt("- - 참 곡선",W-24,48,{a:"right",s:10,w:700,col:C.mute});return}
  if(si<=4){const m=chart(14,30,W-28,H-44,{xr:[1,12],yr:[0,.6],xt:[1,3,6,9,12],yt:[0,.2,.4,.6],xf:t=>"차수 "+t,yf:t=>t.toFixed(1),title:"새 소리 오차 = 편향² + 분산 + 잡음 (200번 다시 잼)",pl:34});
    const a=si===3?ease(f*1.6):1;pline(m,BV.degrees,BV.bias2.map(v=>Math.min(v,.6)),C.drop,2,{al:a});pline(m,BV.degrees,BV.variance.map(v=>Math.min(v,.6)),C.sum,2,{al:a});pline(m,BV.degrees,BV.total.map(v=>Math.min(v,.6)),C.ink,3,{al:a});
    pline(m,[1,12],[BV.noise_var,BV.noise_var],C.mute,1.2,{dash:1});txt(`잡음 ${fmt(BV.noise_var)}`,m.X(12)-4,m.Y(BV.noise_var)-6,{a:"right",s:10,col:C.mute,mono:1});
    const lg=NW?[["편향²",C.drop],["분산",C.sum],["총오차",C.ink]]:[["편향² (너무 단순)",C.drop],["분산 (너무 예민)",C.sum],["총오차",C.ink]];lg.forEach(([s,col],i)=>txt("━ "+s,m.X(5.2)+i*(NW?58:120),m.by+14,{s:NW?9:11,w:800,col}));
    const mk=(d,col,lab,dy)=>{const v=BV.total[d-1],X=m.X(d),Y=m.Y(Math.min(v,.6));c.beginPath();c.arc(X,Y,6,0,7);c.fillStyle=col;c.fill();txt(lab,X+(d>9?-8:8),Y+dy,{a:d>9?"right":"left",s:NW?10:12,mono:1,w:800,col})};
    mk(12,C.plain,`차수 12 · ${fmt(BV.total[11])}`,-10);mk(1,C.plain,`차수 1 · ${fmt(BV.total[0])}`,-10);if(si===4){mk(3,C.sum,`차수 3 · ${fmt(BV.total[2])}`,24);mk(4,C.mute,"4",-10)}return}
  /* si 5: 데이터 크기 × 차수 → 오차 지형 */
  const pr=space(T,{names:["차수","오차","데이터 크기"],L:[10,7,10],ticks:false,center:[5,2.5,5]}),SZ=BV.surface,X=d=>(d-1)*10/11,Z=i=>i*2.5,Y=v=>Math.min(v,.6)*11;const a=ease(f*1.5);
  SZ.forEach((row,i)=>{for(let d=1;d<12;d++)line3(pr,[X(d),Y(row[d-1])*a,Z(i)],[X(d+1),Y(row[d])*a,Z(i)],mix(C.sum,C.plain,Math.min(1,row[d]/.4)),2.4)});
  for(let d=1;d<=12;d++)for(let i=0;i<SZ.length-1;i++)line3(pr,[X(d),Y(SZ[i][d-1])*a,Z(i)],[X(d),Y(SZ[i+1][d-1])*a,Z(i+1)],C.border,1);
  BV.sizes.forEach((n,i)=>lab3(pr,[-.8,0,Z(i)],"점 "+n,{s:NW?9:11,col:C.Z,a:"right"}));[1,3,6,12].forEach(d=>lab3(pr,[X(d),0,-1],String(d),{s:10,col:C.X}));
  lab3(pr,[X(12),Y(SZ[0][11])*a,Z(0)],`점 15 · ${fmt(SZ[0][11])}`,{badge:1,s:NW?10:12,col:C.plain,dy:-14,al:a});lab3(pr,[X(12),Y(SZ[4][11])*a,Z(4)],`점 120 · ${fmt(SZ[4][11])}`,{badge:1,s:NW?10:12,col:C.sum,dy:-14,al:a})}

/* ---- 8 파트: 연표 주판 ---- */
const HIST=[[1901,"PCA","피어슨"],[1951,"KNN","픽스·호지스"],[1967,"K-means","맥퀸"],[1992,"편향–분산","게만 외"],[1995,"SVM","코르테스·바프닉"]];
function scHist(si,f,T){const NW=NWf(),pr=space(T,{names:["연도","",""],L:[10,6,2],ticks:false,origin:false,center:[5,3,1],yaw:.08,pit:-.2,S:NWf()?Math.min(W*.075,H*.06):Math.min(W*.06,H*.075)}),X=y=>(y-1900)/10,z=1;
  line3(pr,[0,0,z],[10.2,0,z],WOOD,NW?5:7);for(let y=1900;y<=2000;y+=20)lab3(pr,[X(y),0,z+1.1],String(y),{s:NW?9:11,col:C.X,mono:1});
  HIST.forEach(([y,nm,who],i)=>{const show=si===0?0:si===1?(nm==="PCA"||nm==="SVM"?ease(f*3):0):si===2?(nm==="PCA"||nm==="SVM"?1:ease(f*3-(i>2?i-2:i)*.5)):1;if(show<=0)return;
    const x=X(y),h=[2.4,4,2.4,2,5][i];line3(pr,[x,0,z],[x,h*show,z],C.mute,1.6);const p=pr(x,h*show,z),r=scrR(pr,[x,h,z],.36);c.beginPath();c.ellipse(p[0],p[1],r*1.55,r*.95,0,0,7);c.fillStyle=BEAD;c.fill();c.strokeStyle="#2E2A24";c.lineWidth=1.4;c.stroke();
    lab3(pr,[x,h*show+.7,z],`${y} ${nm}`,{badge:1,s:NW?9:12,col:C.sum,al:show});if(!NW)lab3(pr,[x,h*show+.7,z],who,{s:10,col:C.mute,dy:22,al:show})});
  if(si===0)badge("다섯 가지 모두 주판처럼 오래된 생각",W/2,22,{s:NW?11:14,col:C.sum,al:ease(f*3)})}

/* ---- 9 파트: 코드와 결과 ---- */
const RES=[["SVM",`${SV.n_support} / 80`,"판을 정한 알",1],["커널",`${fmt(KR.flat_acc)} → ${fmt(KR.lifted_acc)}`,"고리를 들어 올리면",0],["KNN",`${fmt(KN.k1_test_acc)} → ${fmt(KN.best_test_acc)}`,"이웃 1알 → 15알",0],
  ["K-means",`${KM.hit_best} / 20`,"같은 답에 닿은 시작",0],["PCA",fmt(PC.keep2),"축 2개가 남긴 몫",1],["편향·분산",`${fmt(BV.total[11])} → ${fmt(BV.total[2])}`,"차수 12 → 차수 3",1]];
function scCode(si,f,T){const NW=NWf(),x=14,w=W-28,rh=Math.min(44,(H-70)/RES.length),y0=46;txt(NW?"다섯 가지 결과":"다섯 가지 결과 (주판봇 창고 예시 데이터)",x,28,{s:NW?12:14,w:800});
  RES.forEach(([nm,val,note,core],i)=>{const a=si===0?ease(f*4-i*.5):1,y=y0+i*rh;if(a<=0)return;c.globalAlpha=a;panel(x,y,w,rh-6);
    if(si===1&&core){c.strokeStyle=C.sum;c.lineWidth=2.4;c.strokeRect(x+1,y+1,w-2,rh-8)}
    c.globalAlpha=1;txt(nm,x+12,y+rh/2+2,{s:NW?11:14,w:800,col:C.sum,al:a});txt(val,x+(NW?w*.3:w*.28),y+rh/2+2,{s:NW?12:16,w:800,mono:1,al:a});txt(note,x+w-12,y+rh/2+2,{a:"right",s:NW?9:12,col:C.mute,al:a})});
  if(si===1)badge("핵심 숫자 3개",NW?W/2:W-90,NW?H-12:28,{s:NW?11:13,col:C.sum,al:ease(f*3)})}

/* ---- 10 파트: 정리와 대가 ---- */
function scEnd(si,f,T){abacus(T,si,f,{flick:()=>1,names:()=>1,vals:()=>1});const NW=NWf();
  if(si===1){panel(14,14,W-28,NW?46:52);txt("지름 mm · 무게 g · 광택 % → 같은 0~10 눈금으로 맞춘 뒤 거리를 잼",W/2,NW?42:46,{a:"center",s:NW?10:13,w:800,col:C.sum})}
  if(si===0)badge("고전 = 지금도 바로 쓰는 셈",W/2,22,{s:NW?12:14,col:C.sum,al:ease(f*3)})}

const S=[scIntro,scSVM,scKernel,scKNN,scKmeans,scPCA,scBV,scHist,scCode,scEnd];
