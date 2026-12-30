import ToolsMethods from "./ToolsMethods";
import BrandSystem from "./BrandSystem";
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
 ["The challenge","When I worked as a behavior technician at Cortica, I wanted to spend less time navigating data-entry screens and more time attending to the child. I created ABA Companion as an independent concept to explore whether recording trials, tracking behavior and opening session tools could take fewer steps without losing access to important information."],
 ["Design direction","I prioritized continuity during active sessions over maximizing screen space. Persistent navigation keeps Home, Schedule, Clients, Notes and More predictable, while a swipeable panel gives technicians access to safety information without hiding the behavior counter and timer."],
 ["Persona","Illustrative persona: a behavior technician working across home and clinic sessions. Needs quick data entry, clear session status and easy access to approved plans. This is a design hypothesis based on professional experience, not a validated research participant."],
 ["Documentation and accountability","The prototype explores AI Assist suggestions, drawn signatures, locked signed notes, versioned correction requests and simulated BT, BCBA, Admin, Scheduling and Billing roles. Corrections can be routed to clinical, scheduling or billing review while preserving the signed version."],
 ["Validation and next steps","The next step is task-based usability testing with behavior technicians: resume an interrupted visit, record consecutive trials, find an approved safety plan and correct a signed note. Measure completion, errors and unnecessary navigation before claiming improvements. Test mobile and tablet workflows, keyboard accessibility, signature reset and role boundaries. Clinical validation, secure authentication, privacy review and production readiness remain outside this concept. AI suggestions require human approval; the on-device model has not been independently validated."]
];
export default function AbaCaseStudy(){
 return <><CaseHeader/><main className="portfolio-case text-slate-100" style={{fontFamily:"DM Sans, system-ui, sans-serif"}}>
 <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" />
 <section className="bg-gradient-to-b from-[#17171b] to-[#382437] pt-28 pb-16 text-center"><div className={wrap}><p className="text-xs font-semibold tracking-widest text-[#e3afd9]">PRODUCT DESIGN · DEVELOPMENT</p><h1 className="mt-4 text-4xl md:text-6xl font-extrabold">ABA Companion</h1><p className="mt-4 text-lg">Less time navigating. More attention to care.</p><p className="mt-3 text-sm text-slate-300">Independent concept · December 2026</p></div></section>
<section aria-label="Project overview" className="bg-[#19191d] py-8"><dl className="mx-auto grid max-w-[62.5rem] grid-cols-2 gap-x-6 gap-y-5 px-6 md:grid-cols-4"><div><dt className="text-xs font-semibold uppercase tracking-wider text-[#e3afd9]">Role</dt><dd className="mt-2 text-sm font-medium text-slate-100">Product designer &amp; developer</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wider text-[#e3afd9]">Scope</dt><dd className="mt-2 text-sm font-medium text-slate-100">Session tracking &amp; documentation</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wider text-[#e3afd9]">Deliverable</dt><dd className="mt-2 text-sm font-medium text-slate-100">Interactive independent concept</dd></div><div><dt className="text-xs font-semibold uppercase tracking-wider text-[#e3afd9]">Research basis</dt><dd className="mt-2 text-sm font-medium text-slate-100">Firsthand BT experience</dd></div></dl></section>
 <ToolsMethods product="aba"/>
 {[sections[0]].map(([title,detail],i)=><section key={title} className={"py-14 "+(i%2?"bg-[#19191d]":"bg-[#202024]")}><div className={wrap+" grid gap-6 md:grid-cols-[1fr_1.4fr]"}><h2 className="text-2xl font-extrabold uppercase tracking-wider">{title}</h2><p className="leading-relaxed text-slate-300">{detail}</p></div></section>)}
 <section id="persona" className="bg-[#202024] py-14"><div className={wrap}><h2 className="text-2xl font-extrabold uppercase tracking-wider">Primary persona</h2>
 <p className="mt-3 text-sm text-slate-400">Illustrative persona informed by my firsthand BT experience, not an interviewed participant.</p>
 <div className="mt-8 grid gap-5 md:grid-cols-[1fr_1.5fr]"><div className="rounded-2xl border border-[#59445a] bg-[#19191d] p-6"><p className="text-xs font-semibold uppercase tracking-wider text-[#e3afd9]">Behavior technician</p><h3 className="mt-3 text-3xl font-bold">Jamie</h3><p className="mt-3 text-slate-300">Provides one-on-one support in clinic, home and educational settings; records data during active sessions using a mobile device or tablet.</p><blockquote className="mt-5 border-l-2 border-[#e3afd9] pl-4 text-lg font-medium">“I want to record what happened quickly and return my attention to the child.”</blockquote><p className="mt-2 text-xs text-slate-400">Illustrative statement, not an interview quote.</p></div>
 <div className="grid gap-4 sm:grid-cols-2">{[
 ["Goals",["Record responses, prompt levels and behaviors accurately.","Keep the current session and next trial easy to find.","Finish session documentation without unnecessary repetition."]],
 ["Pain points",["Switching between tracking, goals and reference information.","Losing the current trial or place in a session after interruptions.","Navigating extra screens when attention is needed elsewhere."]],
 ["Needs",["Visible progress and feedback after saving data.","Quick access to the approved client-specific plan.","Clear session and note status, including signed notes."]],
 ["User story",["As a BT, I want to record data and reach relevant session tools without leaving my active visit, so I can spend more attention on the child."]]
 ].map(([title,items])=><article key={title} className="rounded-2xl border border-[#59445a] bg-[#19191d] p-5"><h3 className="font-bold text-[#e3afd9]">{title}</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></div></div></section>
 <section id="session-flow" className="bg-[#19191d] py-14"><div className={wrap}><h2 className="text-2xl font-extrabold uppercase tracking-wider">Session flow</h2><p className="mt-4 max-w-2xl text-slate-300">The proposed workflow keeps recording at the center. Reference tools are available without ending the visit, and completed trials advance to the next unfinished trial.</p>
 <div className="mx-auto mt-8 max-w-3xl text-center">
 <div className="mx-auto max-w-md rounded-xl border border-[#655266] bg-[#242128] p-4 font-semibold">Open schedule → start or resume visit</div><p aria-hidden="true" className="my-2 text-[#e3afd9]">↓</p>
 <div className="mx-auto max-w-md rounded-xl border border-[#c58ab7] bg-[#392b39] p-5"><h3 className="font-bold">Active session</h3><p className="mt-1 text-sm text-slate-300">Current goals, visual schedule, behavior tracking and timer</p></div>
 <p aria-hidden="true" className="my-2 text-[#e3afd9]">↓</p>
 <div className="grid gap-3 sm:grid-cols-3">{[
 ["Record goal trial","Choose response and prompt level → record → see saved trial and next unfinished trial."],
 ["Record behavior","Open relevant frequency or duration tracker → record observation."],
 ["Open reference tools","View approved safety plan, goals, notes or information → return to recording."]
 ].map(([title,detail])=><article key={title} className="rounded-xl border border-[#59445a] bg-[#202024] p-4"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm text-slate-300">{detail}</p></article>)}</div>
 <p aria-hidden="true" className="my-2 text-[#e3afd9]">↓</p>
 <div className="mx-auto max-w-md rounded-xl border border-[#c58ab7] p-4 font-semibold">Is the visit complete?</div>
 <div className="mt-3 grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-[#59445a] bg-[#202024] p-4"><p className="text-xs font-semibold uppercase text-[#e3afd9]">No</p><p className="mt-2 font-semibold">Return to active session</p><p className="mt-1 text-sm text-slate-300">Repeat recording or resume after interruption.</p></div><div className="rounded-xl border border-[#59445a] bg-[#202024] p-4"><p className="text-xs font-semibold uppercase text-[#e3afd9]">Yes</p><p className="mt-2 font-semibold">End visit → review notes</p><p className="mt-1 text-sm text-slate-300">Review observations and any optional AI Assist suggestions.</p><p aria-hidden="true" className="my-2 text-[#e3afd9]">↓</p><p className="rounded-lg bg-[#63375e] p-3 font-semibold text-white">Draw signature → Sign &amp; lock</p><p className="mt-2 text-sm text-slate-300">Request a versioned correction if needed.</p></div></div>
 </div><p className="mt-5 text-sm text-slate-400">Design goal: fewer unnecessary navigation steps. The amount of time or steps saved has not yet been measured. Fictional prototype data only; not a clinical system.</p></div></section>
 <PracticeGallery/>
 <section className="py-16 bg-[#19191d]"><div className={wrap}><p className="text-sm font-semibold text-[#e3afd9]">EXPERIENCE MAP</p><h2 className="mt-3 text-3xl font-extrabold">A day in the life of a BT</h2><div className="mt-8 grid gap-4 md:grid-cols-4">{[["Before","Find the visit","Clear schedule states"],["During","Track behavior","Pinned recording and interchangeable tools"],["After","Complete notes","Graphs, comments and AI Assist"],["Follow-up","Correct a signed note","Department routing and version history"]].map(([phase,task,solution])=><article key={phase} className="rounded-2xl bg-[#202024] p-5 border border-[#59445a]"><p className="text-xs uppercase font-bold text-[#e3afd9]">{phase}</p><h3 className="mt-3 font-bold">{task}</h3><p className="mt-3 text-sm text-slate-300">{solution}</p></article>)}</div></div></section>
 <section className="py-16 bg-[#382437] text-white"><div className={wrap}><p className="text-sm font-semibold text-[#ead9eb]">DESIGN ITERATIONS</p><h2 className="mt-3 text-3xl font-extrabold">From friction to clarity</h2><div className="mt-8 grid md:grid-cols-2 gap-5">{[["Ambiguous visit status","Distinct status labels, icons and actions"],["Switching away from tracking","Pinned behavior controls and interchangeable tools"],["Rewriting signed documentation","Correction requests preserve original versions"],["Navigation disappeared during a visit","Keep all five tabs visible and let technicians resume the visit from Home or Schedule."],["The next trial was easy to miss","Mark each saved trial with a check and bring the next unfinished trial into view."],["Forced dark appearance","Native light, dark and system preferences"]].map(([before,after])=><div key={before} className="rounded-2xl bg-white/10 p-6"><p className="text-sm text-[#ead9eb]">Before</p><p className="font-semibold">{before}</p><p className="mt-4 text-sm text-[#ead9eb]">Design response</p><p className="font-semibold">{after}</p></div>)}</div></div></section>
 <section className="py-14 bg-[#202024]"><div className={wrap}><h2 className="text-2xl font-extrabold uppercase tracking-wider">Signed-note correction flow</h2><p className="mt-4 text-slate-300">Replace the need to rewrite an entire note with a versioned correction request.</p><div className="mt-8 max-w-2xl mx-auto text-center"><div className="rounded-xl bg-[#63375e] text-white p-4 font-semibold">BT requests correction with reason</div><p aria-hidden="true" className="my-2">↓</p><div className="grid sm:grid-cols-3 gap-3">{["Clinical → BCBA","Time or location → Scheduling","Billed visit → Billing"].map(x=><div key={x} className="rounded-xl bg-[#392b39] p-4 font-semibold">{x}</div>)}</div><p aria-hidden="true" className="my-2">↓</p><div className="rounded-xl border border-[#c58ab7] p-4">Review request · approve or return</div><p aria-hidden="true" className="my-2">↓</p><div className="rounded-xl bg-[#63375e] text-white p-4">BT edits approved version and re-signs</div><p className="mt-3 text-sm text-slate-300">Original signed note and history preserved.</p></div></div></section>
 {[sections[1]].map(([title,detail],i)=><section key={title} className={"py-14 "+(i%2?"bg-[#19191d]":"bg-[#202024]")}><div className={wrap+" grid gap-6 md:grid-cols-[1fr_1.4fr]"}><h2 className="text-2xl font-extrabold uppercase tracking-wider">{title}</h2><p className="leading-relaxed text-slate-300">{detail}</p></div></section>)}
 <BrandSystem product="aba"/>
 <section id="screens" className="scroll-mt-24 py-16 bg-[#202024]"><div className={wrap}><p className="text-sm font-semibold text-[#e3afd9]">PRODUCT SCREENS</p><h2 className="mt-3 text-3xl font-extrabold">From schedule to signed note</h2><p className="mt-4 text-slate-300">Actual desktop prototype screens in dark mode, using fictional demo data.</p><div className="mt-10 space-y-12">{[["01","Calendar","aba-calendar.webp","Browse scheduled visits by date and start a session directly from the schedule."],["02","Active session","aba-session.webp","Record goal trials and behavior data while keeping safety information and clinical contacts accessible."],["03","Documentation and signature","aba-signature.webp","Review target trends, document observations and draw or reset a signature before locking the note."],["04","Completed visits","aba-completed.webp","Distinguish signed notes from upcoming visits and reopen completed documentation for review."]].map(([number,title,file,detail])=><figure key={file}><div className="mb-4"><p className="text-xs font-bold tracking-wider text-[#e3afd9]">SCREEN {number}</p><h3 className="mt-2 text-2xl font-bold">{title}</h3><p className="mt-2 text-slate-300">{detail}</p></div><a href={"/"+file} target="_blank" rel="noopener noreferrer" aria-label={"View full size: "+title} className="block overflow-hidden rounded-2xl bg-[#171419] shadow-lg ring-1 ring-slate-700"><img src={"/"+file} alt={title+" — ABA Companion desktop prototype"} loading="lazy" className="block w-full h-auto"/></a><figcaption className="mt-3 text-xs text-slate-400">Actual prototype · fictional data · select image to enlarge</figcaption></figure>)}</div></div></section>

 
 {sections.slice(3).map(([title,detail])=><section key={title} className="py-14 bg-[#19191d]"><div className={wrap+" grid gap-6 md:grid-cols-[1fr_1.4fr]"}><h2 className="text-2xl font-extrabold uppercase tracking-wider">{title}</h2><p className="leading-relaxed text-slate-300">{detail}</p></div></section>)}
 </main><CaseFooter/></>;
}

const appOrigin="https://aba-companion.vercel.app";
const tasks={
 schedule:["Daily schedule","It’s 3 PM. Resume Charlie Reed’s 2:30 PM session after a short break.","resumed"],
 session:["Active session","Mark Clean up complete on the visual schedule.","cleanup"],
 safety:["Safety panel","Tap + to record one elopement.","count"],
 signature:["Signature","Draw a fictional mark, then tap Sign & lock.","signed"]
};
function PracticeGallery(){
 const frame=useRef(null);
 const [task,select]=useState("schedule");
 const [reset,restart]=useState(0);
 const [message,show]=useState("");
 useEffect(()=>{
  if(["#demo","#aba-mobile"].includes(location.hash))
   document.getElementById("demo")?.scrollIntoView({behavior:"instant"});
 },[]);
 useEffect(()=>{
  function receive({source,origin,data}){
   if(origin!==appOrigin||source!==frame.current?.contentWindow||data?.task!==task)return;
   if(data.type==="aba-retry")show(previous=>task==="schedule"&&!previous.startsWith("Nice job!")?"Try again! Look for Charlie’s in-progress session.":"Try again! This demo keeps your session open.");
   if(data.type==="aba-complete"&&tasks[task].slice(2).includes(data.action))
    show(task==="schedule"?"Nice job! In Goals, choose a response and prompt level, then tap Record trial.":task==="signature"?"Nice job! Charlie’s note is signed and locked.":"Nice job! Keep exploring or try another task.");
  }
  window.addEventListener("message",receive);
  return ()=>window.removeEventListener("message",receive);
 },[task]);
 function open(key){
  select(key);restart(n=>n+1);show("");
  if(window.matchMedia("(max-width: 767px)").matches){
   requestAnimationFrame(()=>{
    const panel=frame.current?.parentElement;
    if(!panel)return;
    const {top,bottom}=panel.getBoundingClientRect();
    if(top<72||bottom>window.innerHeight)
     panel.scrollIntoView({block:"start",behavior:"instant"});
   });
  }
 }
 return <section id="demo" className="scroll-mt-24 bg-[#171419] px-4 py-10 text-white">
  <div className="mx-auto grid max-w-4xl items-center gap-6 md:grid-cols-2 md:gap-12">
   <div>
    <h2 className="text-3xl font-bold">A session on mobile</h2>
    <p className="my-5 text-slate-300">Follow Charlie’s session from a short break to a signed note. Each task opens a fresh practice example.</p>
    <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
     {Object.entries(tasks).map(([key,[label]])=><button key={key} aria-pressed={task===key} onClick={()=>open(key)}
      className={"rounded-xl border px-3 py-3 text-left font-semibold "+(task===key?"border-transparent bg-[#dfadd4] text-[#251321]":"border-white/30 hover:bg-white/10")}>{label}</button>)}
    </div>
   </div>
   <div className="mx-auto w-full max-w-[410px] scroll-mt-24">
    <div className="mb-3 flex items-center justify-between gap-3 text-sm">
     <div role="status">{message||tasks[task][1]}</div>
     <button className="p-2 underline" onClick={()=>open(task)}>Reset</button>
    </div>
    <iframe key={task+reset} ref={frame} title={"ABA Companion — "+tasks[task][0]}
     sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer"
     className="block w-full rounded-3xl border-4 border-[#564854] shadow-xl"
     style={{height:"clamp(540px, 74svh, 800px)"}} src={appOrigin+"/?practice="+task}/>
   </div>
  </div>
 </section>;
}
