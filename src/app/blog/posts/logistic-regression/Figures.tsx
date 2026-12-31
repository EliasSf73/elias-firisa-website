"use client";
import { useState, useMemo, type ReactNode } from "react";

const teal = "#006961", red = "#b64418", blue = "#46579d";
const hours = [2, 4, 3, 7, 8, 6], labels = [0, 0, 1, 1, 1, 0];
const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));
const bce = (z: number, y: number) => Math.log1p(Math.exp(y ? -z : z));
const avg = (xs: number[]) => xs.reduce((a,b) => a+b, 0)/xs.length;
const seq = (n: number) => Array.from({length:n}, (_,i) => i);
const fmt = (v: number) => Number(v.toFixed(3)).toString();
type Point = [number, number];
type Series = {name: string; color: string; f: (v:number)=>number; dashed?: boolean};
function Slider({label, value, set, min, max, step, suffix=""}: {
  label:string; value:number; set:(v:number)=>void; min:number; max:number; step:number; suffix?:string;
}) {
  return <label><span>{label}<b>{value}{suffix}</b></span>
    <input type="range" min={min} max={max} step={step} value={value}
      aria-label={label} onChange={e=>set(Number(e.target.value))}/></label>;
}
function Figure({title,children,reset}:{title:string;children:ReactNode;reset:()=>void}) {
  return <figure className="experiment" aria-label={title}>
    <div className="fighead"><strong>{title}</strong><button type="button" onClick={reset}>Reset</button></div>
    {children}
  </figure>;
}
function Plot({title,x,y,lines,cursor,points=[],boundary,ticks}: {
  title:string; x:Point; y:Point; lines:Series[]; cursor?:number; points?:Point[]; boundary?:number; ticks?:number[]
}) {
  const X=(a:number)=>42+300*(a-x[0])/(x[1]-x[0]);
  const Y=(b:number)=>178-158*(b-y[0])/(y[1]-y[0]);
  return <div className="plot"><div>{title}</div>
    <svg viewBox="0 0 362 210" role="img" aria-label={title}>
      {seq(5).map(i=>{
        const b=y[0]+i*(y[1]-y[0])/4;
        return <g key={i}><path stroke="#d2dcd6" d={`M42 ${Y(b)}h300`}/>
          <text textAnchor="end" x={36} y={Y(b)+4}>{Number(b.toFixed(2))}</text></g>;
      })}
      {(ticks??seq(5).map(i=>x[0]+i*(x[1]-x[0])/4)).map(a=>
        <text key={a} textAnchor="middle" x={X(a)} y="199">{fmt(a)}</text>)}
      {boundary!==undefined && <path stroke="#748684" strokeDasharray="4 3" d={`M${X(boundary)} 20v158`}/>}
      {lines.map(({name,f,color,dashed})=><polyline key={name} points={seq(201).map(i=>{
        const a=x[0]+i*(x[1]-x[0])/200;
        return X(a)+","+Y(f(a));
      }).join(" ")} fill="none" stroke={color} strokeWidth="2.5" strokeDasharray={dashed?"5 4":undefined}/>)}
      {points.map(([a,b],i)=><circle key={i} cx={X(a)} cy={Y(b)} r={4} fill="#24373e"/>)}
      {cursor!==undefined && <g>
        <path d={`M${X(cursor)} 20v158`} stroke="#7b888b" strokeDasharray="3 3"/>
        {lines.map(l=><circle key={l.name} cx={X(cursor)} cy={Y(l.f(cursor))} r={5} fill={l.color} stroke="white" strokeWidth="1.5"/>)}
      </g>}
    </svg>
    <div className="keys">{lines.map(l=><span key={l.name} style={{color:l.color}}>
      {l.name}{cursor!==undefined && " "+fmt(l.f(cursor))}</span>)}</div>
  </div>;
}

export function Odds() {
  const [p,set]=useState(.8);
  const logit=(v:number)=>Math.log(v/(1-v)), z=logit(p);
  return <Figure title="01  ·  From probability to log-odds" reset={()=>set(.8)}>
    <Slider label="Probability of passing" value={p} set={set} min={.01} max={.99} step={.01}/>
    <div className="pair">
      <Plot title="Log-odds vs. probability" x={[.01,.99]} ticks={[.01,.25,.5,.75,.99]} y={[-5,5]} cursor={p}
        lines={[{name:"Log-odds",f:logit,color:teal}]}/>
      <Plot title="Probability vs. log-odds" x={[-5,5]} y={[0,1]} cursor={z}
        lines={[{name:"Probability",f:sigmoid,color:red}]}/>
    </div>
    <figcaption>Odds of passing <b>{fmt(p/(1-p))} to 1</b>. At 0.5 the odds are even and the log-odds are zero.</figcaption>
  </Figure>;
}

export function CrossEntropy() {
  const [p,set]=useState(.9);
  return <Figure title="02  ·  The cost of a wrong prediction" reset={()=>set(.9)}>
    <Slider label="Predicted probability of passing" value={p} set={set} min={.001} max={.999} step={.001}/>
    <Plot title="Loss vs. predicted probability" x={[.001,.999]} ticks={[.001,.25,.5,.75,.999]} y={[0,7]} cursor={p}
      lines={[{name:"Pass (y = 1)",color:teal,f:v=>-Math.log(v)},{name:"Fail (y = 0)",color:red,f:v=>-Math.log1p(-v)}]}/>
  </Figure>;
}

// Center and scale hours so both axes of the surface have comparable units.
const xs=hours.map(h=>(h-5)/3);
const loss=(w:number,b:number)=>avg(xs.map((x,i)=>bce(w*x+b,labels[i])));
function project(w:number,b:number) {
  return [179+45*w-30*b,175+14*w+17*b-66*loss(w,b)];
}
const mesh=seq(17).flatMap(i=>seq(17).map(j=>{
  const w=i/4-2, b=j/4-2;
  return {depth:i+j,fill:`hsl(170 36% ${96-22*loss(w,b)}%)`,
    points:[[w,b],[w+.25,b],[w+.25,b+.25],[w,b+.25]].map(([a,c])=>project(a,c).join(",")).join(" ")};
})).sort((a,b)=>a.depth-b.depth);
export function Curvature() {
  const [angle,set]=useState(35);
  const a=angle*Math.PI/180, dw=Math.cos(a), db=Math.sin(a);
  const g=(t:number)=>loss(t*dw,t*db);
  const h=avg(xs.map(x=>.25*(dw*x+db)**2));
  const gradient=avg(xs.map((x,i)=>(.5-labels[i])*(dw*x+db)));
  const tangent=(t:number)=>g(0)+t*gradient;
  const quad=(t:number)=>tangent(t)+h*t*t/2;
  const end=project(1.8*dw,1.8*db);
  return <Figure title="03  ·  Curvature along a direction" reset={()=>set(35)}>
    <Slider label="Direction of v" value={angle} set={set} min={0} max={360} step={1} suffix="°"/>
    <div className="pair">
      <div className="plot"><div>Loss surface J(w, b)</div>
        <svg viewBox="0 0 360 230" role="img" aria-label="Loss surface with the selected slice in orange">
          {mesh.map((m,i)=><polygon key={i} fill={m.fill} points={m.points} stroke="#81afa5" strokeWidth=".6"/>)}
          <polyline fill="none" stroke={red} strokeWidth="3" points={seq(81).map(i=>{
            const t=(i-40)*.045;return project(t*dw,t*db).join(",");
          }).join(" ")}/>
          <circle cx={179} cy={project(0,0)[1]} r={4} fill="#163936"/>
          <circle cx={end[0]} cy={end[1]} r={5} fill={red}/>
          <text x={18} y={204}>b (intercept)</text><text x={245} y={204}>w (hours)</text>
        </svg>
        <div className="keys">v = ({fmt(dw)}, {fmt(db)})</div>
      </div>
      <Plot title="Slice through (0, 0) vs. t" x={[-1.8,1.8]} y={[-.4,2.4]} boundary={0}
        lines={[{name:"Loss",color:red,f:g},{name:"Tangent",color:blue,f:tangent,dashed:true},{name:"Quadratic",color:teal,f:quad,dashed:true}]}/>
    </div>
    <figcaption>At the origin, g′(0) = {fmt(gradient)} and <b>vᵀHv = {h.toFixed(4)}</b>. The six exams use (hours − 5) / 3 as the feature. The orange dot marks positive t.</figcaption>
  </Figure>;
}

export function Separation(){
  const [c,set]=useState(.1);
  const att=[60,75,80,85,90,95], z=(v:number)=>c*(v-82.5);
  const points:Point[]=att.map(v=>[v,v>82.5?1:0]);
  const mean=avg(points.map(([x,y])=>bce(z(x),y)));
  const correct=points.filter(([x,y])=>Number(z(x)>=0)===y).length;
  return <Figure title="04  ·  Complete separation" reset={()=>set(.1)}>
    <Slider label="Weight scale c" value={c} set={set} min={.01} max={5} step={.01}/>
    <Plot title="Probability of passing vs. attendance (%)" x={[55,100]} ticks={[60,70,82.5,90,100]} y={[0,1]} points={points} boundary={82.5}
      lines={[{name:"Predicted probability",color:teal,f:v=>sigmoid(z(v))}]}/>
    <div className="predictions">{att.map(x=><span key={x}>{x}%<b>{sigmoid(z(x)).toFixed(4)}</b></span>)}</div>
    <figcaption>Boundary <b>82.5%</b> · Correct <b>{correct}/6</b> · Mean BCE <b>{mean<.0001?mean.toExponential(3):mean.toFixed(6)}</b>. Dots show outcomes. Probabilities are rounded.</figcaption>
  </Figure>;
}

// In coordinates s = (w1+w2)/2 and d = (w1-w2)/2, each contour
// solves BCE(2s) + lambda*(s²+d²) = level. Solve both sides of the valley.
function contours(lambda:number) {
  const base=(s:number)=>avg(hours.map((x,i)=>bce(2*s*x,labels[i])))+lambda*s*s;
  let left=-1,right=1;
  for(let j=0;j<40;j++){
    const mid=(left+right)/2;
    if(avg(hours.map((x,i)=>x*(sigmoid(2*mid*x)-labels[i])))+lambda*mid>0)right=mid;
    else left=mid;
  }
  const min=(left+right)/2;
  return [.02,.075,.18,.36,.68,1.15,1.8,2.6,3.6,5,7,10,14].map(delta=>{
    const radius=lambda ? Math.min(3,Math.sqrt(delta/lambda)) : 3;
    const branches=[-1,1].map(sign=>seq(lambda?91:2).map(i=>{
      const d=lambda?radius*Math.sin(Math.PI*(i/90-.5)):radius*(2*i-1);
      const target=base(min)+delta-lambda*d*d;
      let lo=0,hi=6;
      for(let k=0;k<22;k++){
        const t=(lo+hi)/2;
        if(base(min+sign*t)>target)hi=t;else lo=t;
      }
      const s=min+sign*lo;
      return toPixel([s+d,s-d]);
    }));
    if(radius<3)return "M"+branches[0].join("L")+"L"+branches[1].reverse().join("L")+"Z";
    return branches.map(br=>"M"+br.join("L")).join("");
  }).join("");
}
const toPixel=([a,b]:Point)=>[150+43*a,124-43*b].join(",");
function run(a:number,b:number,lr:number,lambda:number) {
  const path:Point[]=[[a,b]];
  for(let i=0;i<2000;i++){
    const grad=avg(hours.map((x,j)=>x*(sigmoid((a+b)*x)-labels[j])));
    a-=lr*(grad+lambda*a);
    b-=lr*(grad+lambda*b);
    path.push([a,b]);
  }
  return path;
}
function Landscape({title,path,step,lambda,color}:{title:string;path:Point[];step:number;lambda:number;color:string}){
  const lines=useMemo(()=>contours(lambda),[lambda]);
  const [a,b]=path[step];
  const trail=path.slice(0,step+1).filter((_,i)=>i<40||i%10===0||i===step);
  return <div className="plot"><div>{title}</div>
    <svg viewBox="0 0 300 256" role="img" aria-label={title+" loss contours and weight trajectory"}>
      <svg x={39} y={13} width={222} height={222} viewBox="39 13 222 222" overflow="hidden">
        <rect x={39} y={13} width={222} height={222} fill="#f0f4ef"/>
        <path d={lines} stroke="#a0bdb7" fill="none"/>
        <path d="M39 124H261 M150 13V235" stroke="#758e91" strokeDasharray="3 3"/>
        <polyline points={trail.map(toPixel).join(" ")} stroke={color} strokeWidth="2.7" fill="none"/>
        <circle cx={150+43*path[0][0]} cy={124-43*path[0][1]} r={5} fill="white" stroke={color} strokeWidth={2}/>
        <circle cx={150+43*a} cy={124-43*b} r={4.5} fill={color}/>
      </svg>
      {[-2,0,2].map(v=><g key={v}><text x={150+43*v} y={250} textAnchor="middle">{v}</text>
        <text x={32} y={128-43*v} textAnchor="end">{v}</text></g>)}
      <text x={269} y={129}>w₁</text><text x={9} y={24}>w₂</text>
    </svg>
    <div style={{color}}>w = ({a.toFixed(3)}, {b.toFixed(3)})<br/>Gap {(a-b).toFixed(4)}</div>
  </div>;
}
export function Training(){
  const [a,setA]=useState(2), [b,setB]=useState(-1);
  const [lr,setLR]=useState(.02), [lambda,setLambda]=useState(.1), [step,setStep]=useState(2000);
  const plain=useMemo(()=>run(a,b,lr,0),[a,b,lr]);
  const reg=useMemo(()=>run(a,b,lr,lambda),[a,b,lr,lambda]);
  const gap=(p:Point[])=> (t:number)=>{const [x,y]=p[Math.round(t)];return x-y;};
  const extent=Math.max(1,Math.ceil(Math.abs(a-b)));
  return <Figure title="05  ·  Training with duplicate features" reset={()=>{setA(2);setB(-1);setLR(.02);setLambda(.1);setStep(2000)}}>
    <div className="pair">
      <Slider label="Initial w₁" value={a} set={setA} min={-2} max={2} step={.1}/>
      <Slider label="Initial w₂" value={b} set={setB} min={-2} max={2} step={.1}/>
      <Slider label="Learning rate" value={lr} set={setLR} min={.001} max={.06} step={.001}/>
      <Slider label="L2 strength λ" value={lambda} set={setLambda} min={.01} max={.5} step={.01}/>
    </div>
    <Slider label="Training step" value={step} set={setStep} min={0} max={2000} step={1}/>
    <div className="pair">
      <Landscape title="Ordinary" path={plain} step={step} lambda={0} color={blue}/>
      <Landscape title="L2 regularized" path={reg} step={step} lambda={lambda} color={red}/>
    </div>
    <Plot title="Weight difference vs. training step" x={[0,2000]} y={a>=b?[-.1*extent,1.1*extent]:[-1.1*extent,.1*extent]} cursor={step}
      lines={[{name:"Ordinary",color:blue,f:gap(plain)},{name:"L2",color:red,f:gap(reg)}]}/>
    <figcaption>Drag the step slider to trace both paths. Open circles mark initialization. The contours use two copies of study hours without an intercept. The same gap formula holds with an intercept in the NumPy example below.</figcaption>
  </Figure>;
}
