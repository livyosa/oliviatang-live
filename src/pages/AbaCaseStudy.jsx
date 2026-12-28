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

const appOrigin = "https://aba-companion.vercel.app";
const exercises = [
  ["schedule", "Daily schedule", "Open Riley’s “Finish notes”.", {notes:"Riley’s note is open."}],
  ["session", "Active session", "Mark “Clean up” complete.", {cleanup:"All four activities complete."}],
  ["safety", "Safety panel", "Add one elopement using +.", {count:"One occurrence recorded."}],
  ["signature", "Sign & lock", "Draw a fictional mark and sign, or cancel.", {signed:"Practice note signed.", cancel:"Signing canceled."}]
];

function PracticeGallery() {
  const [task, select] = useState(null);
  const [result, setResult] = useState("");
  const dialog = useRef(null);
  const frame = useRef(null);
  useEffect(() => {
    if (["#demo","#aba-mobile"].includes(location.hash))
      document.getElementById("demo")?.scrollIntoView({behavior:"instant"});
  }, []);
  useEffect(() => {
    if (!task) return;
    const modal = dialog.current;
    modal.showModal();
    let timer;
    function complete({origin, source, data}) {
      if (timer || origin !== appOrigin || source !== frame.current?.contentWindow ||
          data?.type !== "aba-complete" || data.task !== task[0] || !Object.hasOwn(task[3], data.action)) return;
      setResult(task[3][data.action]);
      timer = setTimeout(() => modal.close(), 1700);
    }
    window.addEventListener("message", complete);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("message", complete);
    };
  }, [task]);
  return <section id="demo" className="scroll-mt-28 bg-[#171419] px-5 py-10">
    <div className="mx-auto max-w-5xl">
      <h2 className="text-3xl font-bold">A session on mobile</h2>
      <p className="my-5 max-w-2xl text-slate-300">Try a guided task in ABA Companion. Tracking controls stay within reach while you switch between activities and the safety plan.</p>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {exercises.map(item => <div key={item[0]}>
          <img className="block w-full rounded-2xl border border-slate-600 bg-[#161319] object-contain" style={{aspectRatio:"716/1303"}} src={"/aba-mobile/aba-mobile-"+item[0]+".webp"} alt={item[1]}/>
          <button className="try-screen mt-3 text-left font-semibold" aria-haspopup="dialog" onClick={()=>select(item)}>
            {item[1]}<span className="block py-2 text-[#e3afd9]">Try it →</span>
          </button>
        </div>)}
      </div>
    </div>
    <dialog id="practice" ref={dialog} aria-labelledby="practice-title" onClose={()=>{select(null);setResult("");}}
      className="m-auto rounded-2xl bg-slate-900 p-3 text-white backdrop:bg-black/70" style={{width:"min(94vw,420px)",maxHeight:"96dvh"}}>
      <button className="float-right h-11 w-11 text-2xl" aria-label="Close practice" onClick={()=>dialog.current.close()}>×</button>
      <h2 className="text-xl font-bold" id="practice-title">{task?.[2]}</h2>
      <p className="my-3 text-sm">Only task controls are active. Close to reset.</p>
      <div className="relative">
        {task && <iframe ref={frame} title="ABA Companion practice app" sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" src={appOrigin+"/?practice="+task[0]} className="block w-full rounded-xl" style={{height:"max(240px, 90dvh - 125px)"}}/>}
        <div role="status">{result && <div className="success absolute inset-0 grid place-content-center rounded-xl bg-slate-900/95 text-center"><strong className="text-2xl">Nice job!</strong>{result}</div>}</div>
      </div>
    </dialog>
  </section>;
}
