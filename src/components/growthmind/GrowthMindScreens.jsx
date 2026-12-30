import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import signIn from "../../assets/images/screens/sign-in.png";
import createHabit from "../../assets/images/screens/create-habit.png";
import dailyPlanner from "../../assets/images/screens/daily-planner.png";
import habitList from "../../assets/images/screens/habit-list.png";
import habitBenefitsHour from "../../assets/images/screens/habit-benefits-hour.png";
import habitBenefitsMonth from "../../assets/images/screens/habit-benefits-month.png";
import focusTimer from "../../assets/images/screens/focus-timer.png";
import leaveFocus from "../../assets/images/screens/leave-focus-confirmation.png";
import reflection from "../../assets/images/screens/reflection-check-in.png";
import completeRating from "../../assets/images/screens/habit-complete-rating.png";
import weeklyProgress from "../../assets/images/screens/weekly-progress.png";
import progressChart from "../../assets/images/screens/progress-chart.png";

const screens = [
  { src: signIn, title: "Sign In" },
  { src: createHabit, title: "Create Habit" },
  { src: dailyPlanner, title: "Daily Planner" },
  { src: habitList, title: "Habit List" },
  { src: habitBenefitsHour, title: "Habit Benefits · Short Term" },
  { src: habitBenefitsMonth, title: "Habit Benefits · Long Term" },
  { src: focusTimer, title: "Focus Timer" },
  { src: leaveFocus, title: "Leave Focus" },
  { src: reflection, title: "Reflection Check-In" },
  { src: completeRating, title: "Habit Complete" },
  { src: weeklyProgress, title: "Weekly Progress" },
  { src: progressChart, title: "Progress Chart" },
];

function ScreenCard({ screen, onOpen }) {
  return (
    <article className="growthmind-screen-card">
      <button type="button" onClick={onOpen} aria-label={"Try " + screen.title} className="growthmind-screen-slot focus-visible:outline-amber-300">
        <img src={screen.src} alt={`${screen.title} GrowthMind app screen`} />
      </button>
      <p className="growthmind-screen-label">{screen.title}</p>
    </article>
  );
}

export default function GrowthMindScreens({ openDemo }) {
  const loop = [...screens, ...screens];

  return (
    <section className="bg-[#3f5c34] py-24 overflow-hidden">
      <div className="max-w-[72rem] mx-auto px-6 mb-12">
        <motion.h2
          className="font-extrabold text-2xl tracking-[0.15em] text-[#FFF6DB] mb-3"
          initial={{ x: -40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          FINAL SCREENS
        </motion.h2>
        <p className="text-[#dbe4d2] max-w-2xl">
          Individual UI states from onboarding, habit creation, focus, reflection, and progress.
          Select a screen to try the prototype.
        </p>
      </div>

      <div className="growthmind-carousel" aria-label="GrowthMind final interface screens">
        <div className="growthmind-carousel-track">
          {loop.map((screen, index) => (
            <ScreenCard key={`${screen.title}-${index}`} screen={screen} onOpen={() => openDemo(index % screens.length)} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Positions are percentages of the original phone artwork.
const tabs = [
  ["Weekly progress",10,15,88,17,8], ["Planner",2,41,87,18,9], ["Habit list",3,67,88,18,8]
];
const back = ["Back to planner",2,4,6,16,8];
const next = (to) => ["Continue",to,68,87,21,8];
const actions = [
  [["Sign in with sample account",2,10,59,80,5]],
  [["Back to habits",3,5,5,16,8], ...tabs],
  [["Running benefits",4,13,15,74,10],["Start run",6,28,41,45,6],["Focus on creative work",6,29,53,43,11],tabs[0],tabs[2]],
  [["Running benefits",4,13,15,74,10],["Add habit",1,42,75,16,7],tabs[0],tabs[1]],
  [back,["In a month",5,51,58,24,11],...tabs],
  [back,["In an hour",4,15,66,21,14],...tabs],
  [["Stop focus",7,63,84,18,8]],
  [["Stay",6,34,60,33,6],["Leave",2,34,67,33,6]],
  [next(9)],
  [["Return to calendar",2,12,87,18,8],next(10)],
  [back,["Review a day",8,11,16,78,55],["See chart",11,41,71,18,6],tabs[1],tabs[2]],
  [back,["Weekly view",10,42,70,16,8],tabs[1],tabs[2]]
];

// Lucide Static 0.468.0 artwork; license notices at /asset-credits.txt.
function DemoIcon({name}) {
  return (
    <svg data-icon={name} aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block shrink-0">
      {name === "x" ? <><path d="M18 6 6 18"/><path d="m6 6 12 12"/></> :
       name === "pause" ? <><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></> :
       <polygon points="6 3 20 12 6 21 6 3"/>}
    </svg>
  );
}

export function GrowthMindDemo({ start, onClose }) {
  const dialog = useRef(null);
  const [step, setStep] = useState(start);
  const [hints, setHints] = useState(true);
  const [paused, setPaused] = useState(false);
  const screen = screens[step];
  const go = (to) => {
    setPaused(false);
    setStep(to);
    dialog.current.focus({preventScroll:true});
  };
  useEffect(() => {
    const el = dialog.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el.showModal();
    return () => {
      el.close();
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <dialog ref={dialog} aria-label="GrowthMind prototype" onCancel={onClose}
      onClick={e => { if (e.target === dialog.current) onClose(); }}
      style={{fontFamily:"'Mukta Vaani', sans-serif"}}
      className="m-auto rounded-3xl bg-[#fff8e5] text-[#294328] backdrop:bg-black/70 w-[min(94vw,28rem)] max-h-[96dvh]">
      <div className="p-4 flex flex-col items-center gap-3">
        <div className="flex w-full items-center justify-between gap-2">
          <strong aria-live="polite">{screen.title}</strong>
          <button className="inline-flex items-center gap-1 rounded-full border border-green-900/30 px-3 py-2 text-sm" onClick={onClose}>Close <DemoIcon name="x"/></button>
        </div>
        <div className="relative w-[min(100%,318px,32dvh)]">
          <img key={screen.title} src={screen.src} className="block w-full" alt={screen.title + " sample screen"} />
          {actions[step].map(([label,to,x,y,w,h]) => (
            <button key={label} type="button" aria-label={label} title={label} onClick={() => go(to)}
              style={{left:x+"%",top:y+"%",width:w+"%",height:h+"%"}}
              className={"absolute rounded-xl hover:bg-white/25 focus-visible:outline focus-visible:outline-4 focus-visible:outline-sky-400 " +
                (hints ? "ring-2 ring-amber-300 bg-amber-200/10 shadow-[0_0_0_3px_#23371966]" : "")} />
          ))}
          {step === 6 && <button aria-label={paused ? "Resume timer" : "Pause timer"} onClick={() => setPaused(!paused)}
            className={"absolute grid place-items-center left-[42%] top-[84%] w-[16%] h-[8%] bg-[#fff1c8] rounded-full text-[#45631c] " + (hints ? "ring-2 ring-amber-400" : "")}><DemoIcon name={paused?"play":"pause"}/></button>}
        </div>
        <p className="text-sm text-center">{step === 6 ? "Sample timer · Stop to leave or finish below." : hints ? "Tap a highlighted area to explore." : "Tap the screen controls to explore."}</p>
        <div className="flex flex-wrap justify-center items-center gap-3 text-sm font-semibold">
          <button className="py-2 underline" onClick={() => go(2)}>Restart</button>
          <button className="py-2 underline" aria-pressed={hints} onClick={() => setHints(!hints)}>{hints ? "Hide tips" : "Show tips"}</button>
          {step === 6 && <button className="rounded-full bg-[#36531e] text-white px-4 py-2" onClick={() => go(8)}>Finish session</button>}
        </div>
      </div>
    </dialog>
  );
}
