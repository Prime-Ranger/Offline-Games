const EPS=1e-9;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));

/** Return the closest point and outward normal from a convex polygon to a circle. */
export function circlePolygon(circle, polygon){
 let best={distance:Infinity,x:0,y:0,nx:0,ny:0,inside:false};
 const pts=polygon.vertices||polygon;let area=0;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];area+=a.x*b.y-b.x*a.y}const orientation=area>=0?1:-1;
 for(let i=0;i<pts.length;i++){
  const a=pts[i],b=pts[(i+1)%pts.length],ex=b.x-a.x,ey=b.y-a.y,den=ex*ex+ey*ey||1;
  const t=clamp(((circle.x-a.x)*ex+(circle.y-a.y)*ey)/den,0,1),x=a.x+t*ex,y=a.y+t*ey,dx=circle.x-x,dy=circle.y-y,d=Math.hypot(dx,dy);
  if(d<best.distance){let nx,ny;if(d>EPS){nx=dx/d;ny=dy/d}else{const len=Math.hypot(ex,ey)||1;nx=orientation*ey/len;ny=-orientation*ex/len}best={distance:d,x,y,nx,ny,inside:false}}
 }
 // For a convex polygon, all edge cross-products share the winding sign for an interior point.
 let inside=true;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],cross=(b.x-a.x)*(circle.y-a.y)-(b.y-a.y)*(circle.x-a.x);if(cross*orientation < -EPS){inside=false;break}}
 best.inside=inside;if(inside){let nearest=Infinity;for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length],ex=q.x-p.x,ey=q.y-p.y,len=Math.hypot(ex,ey)||1,d=Math.abs((circle.x-p.x)*ey-(circle.y-p.y)*ex)/len;if(d<nearest){nearest=d;best.nx=orientation*ey/len;best.ny=-orientation*ex/len}}best.distance=-nearest}
 return best;
}

export function resolveCircleCircle(a,b,{restitution=.92,slop=.0001,correction=1}={}){
 let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),sum=a.r+b.r;if(d>=sum)return false;
 let nx,ny;if(d<EPS){const rvx=(b.vx||0)-(a.vx||0),rvy=(b.vy||0)-(a.vy||0),v=Math.hypot(rvx,rvy)||1;nx=rvx/v;ny=rvy/v;d=0}else{nx=dx/d;ny=dy/d}
 const ia=a.invMass??(a.mass>0?1/a.mass:1),ib=b.invMass??(b.mass>0?1/b.mass:1),inv=ia+ib;if(inv<=0)return false;
 const overlap=sum-d,move=Math.max(overlap-slop,0)*correction/inv;a.x-=nx*move*ia;a.y-=ny*move*ia;b.x+=nx*move*ib;b.y+=ny*move*ib;
 const rvx=(b.vx||0)-(a.vx||0),rvy=(b.vy||0)-(a.vy||0),along=rvx*nx+rvy*ny;if(along<0){const j=-(1+restitution)*along/inv,ix=j*nx,iy=j*ny;a.vx=(a.vx||0)-ix*ia;a.vy=(a.vy||0)-iy*ia;b.vx=(b.vx||0)+ix*ib;b.vy=(b.vy||0)+iy*ib}
 return true;
}

export function resolveCirclePolygon(circle,polygon,{restitution=.92,slop=.0001,correction=1}={}){
 const hit=circlePolygon(circle,polygon),depth=hit.inside?circle.r-hit.distance:circle.r-hit.distance;if(depth<=0)return false;
 const nx=hit.nx,ny=hit.ny;circle.x+=nx*Math.max(depth-slop,0)*correction;circle.y+=ny*Math.max(depth-slop,0)*correction;
 const vn=(circle.vx||0)*nx+(circle.vy||0)*ny;if(vn<0){const j=-(1+restitution)*vn;circle.vx=(circle.vx||0)+j*nx;circle.vy=(circle.vy||0)+j*ny}
 return true;
}

/**
 * Integrate circles against each other and static convex polygons. `dt` is seconds.
 * Eight fixed substeps are always performed; a displacement cap prevents a fast
 * body from jumping across a collider between those substeps.
 */
export function stepPhysics({circles,polygons=[],dt,restitution=.92,friction=.985,substeps=8,maxTravelRadius=.72}={}){
 const n=8,step=Math.max(0,Number(dt)||0)/n;for(let s=0;s<n;s++){
  for(const b of circles){const r=Math.max(b.r||1,EPS),vx=b.vx||0,vy=b.vy||0,travel=Math.hypot(vx,vy)*step,scale=travel>r*maxTravelRadius?r*maxTravelRadius/travel:1;b.x+=vx*step*scale;b.y+=vy*step*scale}
  for(const b of circles)for(const p of polygons)resolveCirclePolygon(b,p,{restitution});
  for(let i=0;i<circles.length;i++)for(let j=i+1;j<circles.length;j++)resolveCircleCircle(circles[i],circles[j],{restitution});
  const drag=Math.pow(friction,step*60);for(const b of circles){b.vx=(b.vx||0)*drag;b.vy=(b.vy||0)*drag;if(Math.abs(b.vx)<1e-5)b.vx=0;if(Math.abs(b.vy)<1e-5)b.vy=0}
 }
 return circles;
}

export function rectPolygon(x,y,width,height){return{vertices:[{x,y},{x:x+width,y},{x:x+width,y:y+height},{x,y:y+height}]}}
