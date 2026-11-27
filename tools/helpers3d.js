/* ---- 3D 도우미 ---- */
function line3(pr,a,b,col,lw=2,o={}){const A=pr(...a),B=pr(...b);c.save();if(o.dash)c.setLineDash(o.dash===true?[5,4]:o.dash);c.globalAlpha=o.al??1;c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();c.restore()}
function path3(pr,pts,col,lw,t=1,o={}){let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(...pts[i].map((v,k)=>v-pts[i-1][k]));seg.push(d);L+=d}
  let rest=L*Math.max(0,Math.min(1,t)),end=pts[0];c.save();if(o.dash)c.setLineDash([5,4]);c.globalAlpha=o.al??1;c.strokeStyle=col;c.lineWidth=lw;c.lineJoin="round";c.beginPath();let p=pr(...pts[0]);c.moveTo(p[0],p[1]);
  for(let i=1;i<pts.length&&rest>0;i++){const k=Math.min(1,rest/seg[i-1]);end=pts[i-1].map((v,j)=>v+(pts[i][j]-v)*k);p=pr(...end);c.lineTo(p[0],p[1]);rest-=seg[i-1]}c.stroke();c.restore();return end}
function arrow3(pr,a,b,col,lw=3,o={}){line3(pr,a,b,col,lw,o);const A=pr(...a),B=pr(...b),ang=Math.atan2(B[1]-A[1],B[0]-A[0]),h=o.head||10;c.globalAlpha=o.al??1;c.fillStyle=col;c.beginPath();c.moveTo(B[0],B[1]);c.lineTo(B[0]-h*Math.cos(ang-.42),B[1]-h*Math.sin(ang-.42));c.lineTo(B[0]-h*Math.cos(ang+.42),B[1]-h*Math.sin(ang+.42));c.fill();c.globalAlpha=1}
function lab3(pr,v,s,o={}){const p=pr(...v);if(o.badge)badge(s,p[0]+(o.dx||0),p[1]+(o.dy||0),{s:o.s||12,col:o.col,al:o.al});else txt(s,p[0]+(o.dx||0),p[1]+(o.dy||0),{a:o.a||"center",s:o.s||11,w:o.w||800,col:o.col||C.ink,mono:o.mono,al:o.al})}
/* 좌표 축: 축마다 길이가 다르다 (x 주황빨강, y 초록 위, z 파랑 — 오른손 좌표계) */
function axesR(pr,L,o={}){const [lx,ly,lz]=L;c.lineWidth=1;
  for(let i=0;i<=lx;i++){c.strokeStyle=i%2?C.grid:C.border;c.globalAlpha=i%2?.6:1;const a=pr(i,0,0),b=pr(i,0,lz);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  for(let i=0;i<=lz;i++){c.strokeStyle=i%2?C.grid:C.border;c.globalAlpha=i%2?.6:1;const a=pr(0,0,i),b=pr(lx,0,i);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}c.globalAlpha=1;
  const names=o.names||["x","y","z"];
  [[names[0],[lx+1.6,0,0],C.X,0,lx],[names[1],[0,ly+1.6,0],C.Y,1,ly],[names[2],[0,0,lz+1.6],C.Z,2,lz]].forEach(([n,e,col,k,len])=>{arrow3(pr,[0,0,0],e,col,2.4,{head:9});const p=pr(...e),q=pr(...e.map(v=>v?v-.9:0)),ang=Math.atan2(p[1]-q[1],p[0]-q[0]);
    txt(n,p[0]+12*Math.cos(ang),p[1]+12*Math.sin(ang)+4,{a:"center",s:o.ns||14,w:800,col});
    if(o.ticks!==false)for(let t=2;t<=len;t+=2){const v=[0,0,0];v[k]=t;const P2=pr(...v);txt(String(t),P2[0]+(k===1?-10:0),P2[1]+(k===1?4:14),{a:"center",s:9,mono:1,w:600,col,al:.9})}});
  if(o.origin!==false){const o0=pr(0,0,0);txt("(0, 0, 0)",o0[0]-6,o0[1]+16,{a:"right",s:10,mono:1,w:600,col:C.mute})}}
