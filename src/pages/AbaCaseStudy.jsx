import { useState } from "react";
import CaseHeader from "../components/growthmind/GrowthMindHeader";
import CaseFooter from "../components/growthmind/GrowthMindFooter";

export function AbaPreview({interactive=false}) {
 const [count,setCount]=useState(0);
 const [plan,setPlan]=useState(false);
 return <div className="w-full rounded-2xl bg-white p-5 text-left text-slate-800 shadow-xl ring-1 ring-slate-200">
 <div className="flex justify-between text-xs font-semibold"><span>ABA COMPANION</span><span className="text-teal-700">Sample session</span></div>
 <h3 className="mt-5 text-xl font-bold">Session overview</h3><p className="text-xs text-slate-500">Demo client · Behavior tracking</p>
 <div className="mt-4 rounded-xl bg-teal-50 p-4"><p className="text-sm font-semibold">Frequency tracking</p><div className="mt-2 flex items-center justify-between"><strong className="text-3xl">{count}</strong>{interactive ? <button className="rounded-lg bg-teal-800 px-4 py-2 text-white" onClick={()=>setCount(c=>c+1)}>+ Record</button> : <span className="rounded-lg bg-teal-800 px-4 py-2 text-white">+ Record</span>}</div></div>
 <div className="mt-3 rounded-xl border border-slate-200 p-3 text-sm">{interactive ? <button className="font-semibold text-teal-800" onClick={()=>setPlan(p=>!p)}> {plan?"Hide":"View"} crisis plan</button>: "Crisis intervention plan →"}{plan&&<p className="mt-2 text-slate-600">Illustrative placeholder only. Follow the approved client-specific plan.</p>}</div>
 {interactive&&<button className="mt-3 text-xs underline" onClick={()=>{setCount(0);setPlan(false)}}>Reset demo</button>}
 </div>;
}
const wrap="max-w-[62.5rem] mx-auto px-6";
const sections=[
 ["The challenge","Behavior technicians need to record observations during sessions while staying attentive to the client. Switching between tracking, plans and documentation can add friction."],
 ["Design direction","Keep active tracking accessible, surface client-specific information quickly, and make documentation reviewable before signing."],
 ["Persona","Illustrative persona: a behavior technician working across home and clinic sessions. Needs quick data entry, clear session status and easy access to approved plans. This is a design hypothesis based on professional experience, not a validated research participant."],
 ["Documentation and accountability","The prototype explores AI Assist suggestions, drawn signatures, locked signed notes, versioned correction requests and simulated BT, BCBA and admin roles. Corrections can be routed to clinical, scheduling or billing review while preserving the signed version."],
 ["Validation and next steps","Test mobile and tablet workflows, keyboard accessibility, signature reset and role boundaries. Clinical validation, secure authentication, privacy review and production readiness remain outside this concept."]
];
export default function AbaCaseStudy(){
 return <><CaseHeader/><main className="text-slate-800">
 <section className="bg-gradient-to-b from-teal-50 to-teal-100 pt-28 pb-16 text-center"><div className={wrap}><p className="text-xs font-semibold tracking-widest text-teal-800">PRODUCT DESIGN · DEVELOPMENT</p><h1 className="mt-4 text-4xl md:text-6xl font-extrabold">ABA Companion</h1><p className="mt-4 text-lg">Less time navigating. More attention to care.</p><p className="mt-3 text-sm text-slate-600">Independent concept · December 2026</p><a href="#demo" className="inline-block mt-6 rounded-full bg-teal-800 px-6 py-3 font-semibold text-white">Try the interaction demo →</a><div className="mx-auto mt-10 max-w-md"><AbaPreview/></div><p className="mt-4 text-xs text-slate-600">Illustrative interface preview</p></div></section>
 {sections.slice(0,3).map(([title,detail],i)=><section key={title} className={"py-14 "+(i%2?"bg-teal-50":"bg-white")}><div className={wrap+" grid gap-6 md:grid-cols-[1fr_1.4fr]"}><h2 className="text-2xl font-extrabold uppercase tracking-wider">{title}</h2><p className="leading-relaxed text-slate-700">{detail}</p></div></section>)}
 <section className="bg-teal-50 py-14"><div className={wrap}><h2 className="text-2xl font-extrabold uppercase tracking-wider">Session flow</h2><ol className="mt-8 grid gap-4 sm:grid-cols-3">{["Open scheduled visit","Review client plan","Record observations","Review session note","Draw signature and lock","Request correction if needed"].map((step,i)=><li key={step} className="rounded-xl bg-white p-5 shadow-sm"><span className="text-xs font-bold text-teal-700">STEP {i+1}</span><p className="mt-2 font-semibold">{step}</p></li>)}</ol></div></section>
 <section id="demo" className="scroll-mt-24 py-16 bg-white"><div className={wrap}><h2 className="text-2xl font-extrabold uppercase tracking-wider">Interactive concept</h2><p className="mt-3 text-slate-600">Try recording a sample observation or opening the plan panel. This is a simplified interaction, not the full clinical app.</p><div className="mt-8 max-w-md mx-auto"><AbaPreview interactive/></div></div></section>
 {sections.slice(3).map(([title,detail])=><section key={title} className="py-14 bg-teal-50"><div className={wrap+" grid gap-6 md:grid-cols-[1fr_1.4fr]"}><h2 className="text-2xl font-extrabold uppercase tracking-wider">{title}</h2><p className="leading-relaxed text-slate-700">{detail}</p></div></section>)}
 </main><CaseFooter/></>;
}
