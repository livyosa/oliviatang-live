import { useState, useEffect, useRef } from "react";
import CaseHeader from "../components/growthmind/GrowthMindHeader";
import CaseFooter from "../components/growthmind/GrowthMindFooter";

export function AbaPreview({interactive=false}) {
 const [count,setCount]=useState(0);
 const [plan,setPlan]=useState(false);
 return <div className="w-full rounded-2xl bg-white p-5 text-left text-slate-800 shadow-xl ring-1 ring-slate-200">
 <div className="flex justify-between text-xs font-semibold"><span>ABA COMPANION</span><span className="text-[#75436e]">Sample session</span></div>
 <h3 className="mt-5 text-xl font-bold">Session overview</h3><p className="text-xs text-slate-500">Demo client · Behavior tracking</p>
 <div className="mt-4 rounded-xl bg-[#f8f3f8] p-4"><p className="text-sm font-semibold">Frequency tracking</p><div className="mt-2 flex items-center justify-between"><strong className="text-3xl">{count}</strong>{interactive ? <button className="rounded-lg bg-[#63375e] px-4 py-2 text-white" onClick={()=>setCount(c=>c+1)}>+ Record</button> : <span className="rounded-lg bg-[#63375e] px-4 py-2 text-white">+ Record</span>}</div></div>
 <div className="mt-3 rounded-xl border border-slate-200 p-3 text-sm">{interactive ? <button className="font-semibold text-[#63375e]" onClick={()=>setPlan(p=>!p)}> {plan?"Hide":"View"} crisis plan</button>: "Crisis intervention plan →"}{plan&&<p className="mt-2 text-slate-600">Illustrative placeholder only. Follow the approved client-specific plan.</p>}</div>
 {interactive&&<button className="mt-3 text-xs underline" onClick={()=>{setCount(0);setPlan(false)}}>Reset demo</button>}
 </div>;
}
const wrap="max-w-[62.5rem] mx-auto px-6";
const sections=[
 ["The challenge","Behavior technicians need to record observations during sessions while staying attentive to the client. Switching between tracking, plans and documentation can add friction."],
 ["Design direction","Keep active tracking accessible while switching between activity timer, token board, first/then board, choice board and visual schedule. Graph targeted behaviors and skills, capture daily observations and plan the next session."],
 ["Persona","Illustrative persona: a behavior technician working across home and clinic sessions. Needs quick data entry, clear session status and easy access to approved plans. This is a design hypothesis based on professional experience, not a validated research participant."],
 ["Documentation and accountability","The prototype explores AI Assist suggestions, drawn signatures, locked signed notes, versioned correction requests and simulated BT, BCBA, Admin, Scheduling and Billing roles. Corrections can be routed to clinical, scheduling or billing review while preserving the signed version."],
 ["Validation and next steps","Test mobile and tablet workflows, keyboard accessibility, signature reset and role boundaries. Clinical validation, secure authentication, privacy review and production readiness remain outside this concept. AI suggestions require human approval; the on-device model has not been independently validated."]
];
export default function AbaCaseStudy(){
 return <><CaseHeader/><main className="portfolio-case text-slate-100">
 <section className="bg-gradient-to-b from-[#17171b] to-[#382437] pt-28 pb-16 text-center"><div className={wrap}><p className="text-xs font-semibold tracking-widest text-[#e3afd9]">PRODUCT DESIGN · DEVELOPMENT</p><h1 className="mt-4 text-4xl md:text-6xl font-extrabold">ABA Companion</h1><p className="mt-4 text-lg">Less time navigating. More attention to care.</p><p className="mt-3 text-sm text-slate-300">Independent concept · December 2026</p></div></section>
 <PracticeGallery/>
 {sections.slice(0,3).map(([title,detail],i)=><section key={title} className={"py-14 "+(i%2?"bg-[#19191d]":"bg-[#202024]")}><div className={wrap+" grid gap-6 md:grid-cols-[1fr_1.4fr]"}><h2 className="text-2xl font-extrabold uppercase tracking-wider">{title}</h2><p className="leading-relaxed text-slate-300">{detail}</p></div></section>)}
 <section className="bg-[#19191d] py-14"><div className={wrap}><h2 className="text-2xl font-extrabold uppercase tracking-wider">Session flow</h2><ol className="mt-8 grid gap-4 sm:grid-cols-3">{["Open scheduled visit","Review client plan","Record observations","Review session note","Draw signature and lock","Request correction if needed"].map((step,i)=><li key={step} className="rounded-xl bg-[#202024] p-5 shadow-sm"><span className="text-xs font-bold text-[#e3afd9]">STEP {i+1}</span><p className="mt-2 font-semibold">{step}</p></li>)}</ol></div></section>
 <section className="py-16 bg-[#19191d]"><div className={wrap}><p className="text-sm font-semibold text-[#e3afd9]">04 / EXPERIENCE MAP</p><h2 className="mt-3 text-3xl font-extrabold">A day in the life of a BT</h2><div className="mt-8 grid gap-4 md:grid-cols-4">{[["Before","Find the visit","Clear schedule states"],["During","Track behavior","Pinned recording and interchangeable tools"],["After","Complete notes","Graphs, comments and AI Assist"],["Follow-up","Correct a signed note","Department routing and version history"]].map(([phase,task,solution])=><article key={phase} className="rounded-2xl bg-[#202024] p-5 border border-[#59445a]"><p className="text-xs uppercase font-bold text-[#e3afd9]">{phase}</p><h3 className="mt-3 font-bold">{task}</h3><p className="mt-3 text-sm text-slate-300">{solution}</p></article>)}</div></div></section>
 <section className="py-16 bg-[#382437] text-white"><div className={wrap}><p className="text-sm font-semibold text-[#ead9eb]">05 / DESIGN ITERATIONS</p><h2 className="mt-3 text-3xl font-extrabold">From friction to clarity</h2><div className="mt-8 grid md:grid-cols-2 gap-5">{[["Ambiguous visit status","Distinct status labels, icons and actions"],["Switching away from tracking","Pinned behavior controls and interchangeable tools"],["Rewriting signed documentation","Correction requests preserve original versions"],["Forced dark appearance","Native light, dark and system preferences"]].map(([before,after])=><div key={before} className="rounded-2xl bg-white/10 p-6"><p className="text-sm text-[#ead9eb]">Before</p><p className="font-semibold">{before}</p><p className="mt-4 text-sm text-[#ead9eb]">Design response</p><p className="font-semibold">{after}</p></div>)}</div></div></section>
 <section className="py-14 bg-[#202024]"><div className={wrap}><h2 className="text-2xl font-extrabold uppercase tracking-wider">Signed-note correction flow</h2><p className="mt-4 text-slate-300">Replace the need to rewrite an entire note with a versioned correction request.</p><div className="mt-8 max-w-2xl mx-auto text-center"><div className="rounded-xl bg-[#63375e] text-white p-4 font-semibold">BT requests correction with reason</div><p aria-hidden="true" className="my-2">↓</p><div className="grid sm:grid-cols-3 gap-3">{["Clinical → BCBA","Time or location → Scheduling","Billed visit → Billing"].map(x=><div key={x} className="rounded-xl bg-[#392b39] p-4 font-semibold">{x}</div>)}</div><p aria-hidden="true" className="my-2">↓</p><div className="rounded-xl border border-[#c58ab7] p-4">Review request · approve or return</div><p aria-hidden="true" className="my-2">↓</p><div className="rounded-xl bg-[#63375e] text-white p-4">BT edits approved version and re-signs</div><p className="mt-3 text-sm text-slate-300">Original signed note and history preserved.</p></div></div></section>
 <section id="screens" className="scroll-mt-24 py-16 bg-[#202024]"><div className={wrap}><p className="text-sm font-semibold text-[#e3afd9]">PRODUCT SCREENS</p><h2 className="mt-3 text-3xl font-extrabold">From schedule to signed note</h2><p className="mt-4 text-slate-300">Actual desktop prototype screens in dark mode, using fictional demo data.</p><div className="mt-10 space-y-12">{[["01","Calendar","aba-calendar.webp","Browse scheduled visits by date and start a session directly from the schedule."],["02","Active session","aba-session.webp","Record goal trials and behavior data while keeping safety information and clinical contacts accessible."],["03","Documentation and signature","aba-signature.webp","Review target trends, document observations and draw or reset a signature before locking the note."],["04","Completed visits","aba-completed.webp","Distinguish signed notes from upcoming visits and reopen completed documentation for review."]].map(([number,title,file,detail])=><figure key={file}><div className="mb-4"><p className="text-xs font-bold tracking-wider text-[#e3afd9]">SCREEN {number}</p><h3 className="mt-2 text-2xl font-bold">{title}</h3><p className="mt-2 text-slate-300">{detail}</p></div><a href={"/"+file} target="_blank" rel="noopener noreferrer" aria-label={"View full size: "+title} className="block overflow-hidden rounded-2xl bg-[#171419] shadow-lg ring-1 ring-slate-700"><img src={"/"+file} alt={title+" — ABA Companion desktop prototype"} loading="lazy" className="block w-full h-auto"/></a><figcaption className="mt-3 text-xs text-slate-400">Actual prototype · fictional data · select image to enlarge</figcaption></figure>)}</div></div></section>
 <section className="py-14 bg-[#19191d]"><div className={wrap}><h2 className="text-2xl font-extrabold uppercase tracking-wider">Visual system</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">{[["Plum","#63375E"],["Lavender","#C58AB7"],["Warm ivory","#FAF7F2"],["Dark canvas","#171419"]].map(([name,color])=><div key={name}><div className="h-24 rounded-xl ring-1 ring-black/10" style={{backgroundColor:color}}/><p className="mt-2 font-semibold">{name}</p><p className="text-sm">{color}</p></div>)}</div><p className="mt-5 text-sm text-slate-300">Light, dark and system appearance options. Palette shown is illustrative.</p></div></section>
 
 {sections.slice(3).map(([title,detail])=><section key={title} className="py-14 bg-[#19191d]"><div className={wrap+" grid gap-6 md:grid-cols-[1fr_1.4fr]"}><h2 className="text-2xl font-extrabold uppercase tracking-wider">{title}</h2><p className="leading-relaxed text-slate-300">{detail}</p></div></section>)}
 </main><CaseFooter/></>;
}

// Control bounds measured on 215px-wide copies of the uncropped app views.
const headerControls = [
  ["Back to schedule",4,5,60,25],["Switch role",165,9,46,34],
  ["Safety",54,48,40,29],["End session",95,48,61,29]
];
const tabs = ["Safety tab","Team","Notes tab","Info","Toggle panel"];
const controls = {
  schedule:[
    ["Correction inbox",8,28,199,27],["Start Alex’s session",16,127,184,25],
    ["Finish notes",135,200,66,28,true],["Start Charlie’s session",16,276,184,26],
    ["Start Sam’s session",16,350,184,27]
  ],
  session:[
    ...headerControls,["Client tools",12,84,190,33],
    ...["Timer","Tokens","First/then","Choices","Schedule"].map((n,i)=>[n,17+i*36,119,36,33]),
    ["Edit",138,156,33,30],["Expand schedule",172,156,28,30],
    ...["Check in","Play","Snack","Clean up"].map((n,i)=>[n,17,189+i*29,181,27,i===3]),
    ...["Goals","Behaviors","Notes"].map((n,i)=>[n,8+i*67,318,65,28]),
    ["Record elopement",79,353,28,32],["Stop timer",178,353,28,32],
    ...tabs.map((n,i)=>[n,6+i*44,388,i===4?28:43,30])
  ],
  safety:[
    ...headerControls,
    ...["Independent","Visual","Gestural","Verbal","Modeling","Partial physical"].map((n,i)=>
      [n,17+i%2*93,99+Math.floor(i/2)*29,89,i<4?26:19]),
    ["Record elopement",77,181,28,34,true],["Stop timer",179,181,29,34],
    ...tabs.map((n,i)=>[n,6+i*44,216,i===4?28:43,29]),
    ["Early warning signs",6,288,202,56],["Intervention procedures",6,348,202,42]
  ],
  signature:[
    ["Reset signature",13,223,83,23],["Cancel",13,273,46,28,true],
    ["Sign & lock",61,273,140,28,true]
  ]
};
const exercises = [
  ["schedule","Daily schedule","Open Riley’s pending note."],
  ["session","Active session","Mark Clean up complete."],
  ["safety","Safety panel","Add one elopement."],
  ["signature","Signature","Draw a practice mark and sign, or cancel."]
];

function ScreenTask({item}) {
  const [id,title,instruction] = item;
  const [misses, setMisses] = useState(0);
  const [success, setSuccess] = useState("");
  const [hint, setHint] = useState("");
  const [ink, setInk] = useState("");
  const pointer = useRef(null);
  const timer = useRef(null);
  const height = id==="session" ? 421 : 391;
  const bounds = (x,y,w,h) => ({left:x/215*100+"%",top:y/height*100+"%",width:w/215*100+"%",height:h/height*100+"%"});
  useEffect(() => () => clearTimeout(timer.current), []);
  function answer(correct,label) {
    if (success) return;
    if (label==="Reset signature") {
      setInk(""); setMisses(0); setHint("Pad cleared"); return;
    }
    if (label==="Sign & lock" && !ink.includes("L")) {
      setHint("Draw a mark first"); setMisses(n=>n+1); return;
    }
    if (!correct) {
      setHint(""); setMisses(n=>n+1); return;
    }
    setHint(""); setInk("");
    setSuccess(misses ? "Well done!" : "Nice job!");
    setMisses(0);
    timer.current = setTimeout(() => setSuccess(""), 1800);
  }
  function draw(e,start) {
    if (success || !e.isPrimary) return;
    const pad=e.currentTarget;
    if(start){
      pointer.current=e.pointerId;
      pad.setPointerCapture(e.pointerId);
      setHint("");setMisses(0);
    } else if(pointer.current!==e.pointerId) return;
    const box=pad.getBoundingClientRect();
    const x=Math.round((e.clientX-box.left)*480/box.width);
    const y=Math.round((e.clientY-box.top)*180/box.height);
    setInk(old=>old+(start?"M":"L")+x+" "+y);
  }
  return <article className="min-w-0">
    <h3 className="font-bold">{title}</h3>
    <p id={"task-"+id} className="mt-1 mb-3 min-h-10 text-sm text-slate-300">{instruction}</p>
    <div className="relative overflow-hidden rounded-2xl border border-slate-600 bg-black" style={{aspectRatio:"716/1303"}}>
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2" style={{width:id==="session"?"92.94%":"100%"}}>
        <button type="button" tabIndex={-1} aria-hidden="true" className="block h-full w-full cursor-pointer" onClick={()=>answer(false)}>
          <img draggable={false} className="block h-full w-full" src={"/aba-mobile/aba-mobile-"+id+".webp"} alt=""/>
        </button>
        {id==="signature" && <button type="button" aria-label="Draw a practice mark or press Enter for a sample" aria-describedby="task-signature"
          className="absolute touch-none cursor-crosshair rounded-lg focus-visible:outline focus-visible:outline-white"
          style={{...bounds(15,152,185,70),background:ink?"#181419":"transparent",boxShadow:misses&&!ink?"0 0 0 2px #ffe496":"none"}}
          onPointerDown={e=>draw(e,true)} onPointerMove={e=>draw(e,false)}
          onLostPointerCapture={()=>{pointer.current=null;}}
          onClick={e=>{if(e.detail===0&&!success){setInk("M80 110 L160 50 L125 138 L224 75 L205 120 L380 98");setHint("");setMisses(0);}}}>
          <svg className="block h-full w-full" viewBox="0 0 480 180" preserveAspectRatio="none" aria-hidden="true">
            <path d={ink} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>}
        {controls[id].map(([label,x,y,w,h,correct])=>{
          const sign=label==="Sign & lock";
          const ready=sign && ink.includes("L");
          const highlight=misses && correct && (!sign || ready);
          return <button key={label} type="button" aria-label={label} aria-describedby={"task-"+id}
            className="absolute cursor-pointer rounded-md hover:ring-1 hover:ring-white/70 active:ring-2 active:ring-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            style={{...bounds(x,y,w,h),background:ready?"#864473":"transparent",color:"white",fontSize:12,
              boxShadow:highlight?"0 0 0 2px #ffe496, 0 0 16px #ffe49677":undefined}}
            onClick={()=>answer(correct,label)}>{ready?label:null}</button>;
        })}
      </div>
      <div role="status" aria-live="polite" className="pointer-events-none absolute inset-x-0 top-[12%] text-center">
        {(success||hint||misses>0)&&<strong className="inline-block rounded-full px-4 py-2 text-sm shadow-lg"
          style={{background:success?"#b8f4de":"#ffe9b5",color:"#211826"}}>
          {success || hint || (misses%2 ? "Try again!" : "You can do it!")}
        </strong>}
      </div>
    </div>
  </article>;
}

function PracticeGallery() {
  useEffect(() => {
    if (["#demo","#aba-mobile"].includes(location.hash))
      document.getElementById("demo")?.scrollIntoView({behavior:"instant"});
  }, []);
  return <section id="demo" className="scroll-mt-28 bg-[#171419] px-5 py-10">
    <div className="mx-auto max-w-6xl">
      <h2 className="text-3xl font-bold">A session on mobile</h2>
      <p className="my-5 max-w-2xl text-slate-300">Tap directly on each screen to complete the task above it. Use a fictional mark for the signature. Nothing is saved.</p>
      <div className="mx-auto grid max-w-xs grid-cols-1 gap-7 sm:max-w-2xl sm:grid-cols-2 lg:max-w-none lg:grid-cols-4 lg:gap-5">
        {exercises.map(item=><ScreenTask key={item[0]} item={item}/>)}
      </div>
    </div>
  </section>;
}
