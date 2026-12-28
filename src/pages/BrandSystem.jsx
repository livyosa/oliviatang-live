import { useState } from "react";

const systems = {
  aba: {
    name: "ABA Companion",
    story: "Plum draws attention to the next action. A timer, checkmark or label explains each session state, even without color.",
    colors: [
      ["Charcoal", "#171419", "Dark canvas", true],
      ["Plum", "#80426F", "Primary action", true],
      ["Mauve", "#C58AB7", "Dark mode action"],
      ["Lavender", "#F2E4F8", "Active surface"],
      ["Ivory", "#FBF8F3", "Light canvas"]
    ],
    icons: [["M5 12l4 4 10-10","Completed"],["M9 3h6M12 6v2M12 11v4l3 1M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0","In progress"],["M5 3h10l4 4v14H5zM9 11h6M9 15h4","Note pending"]],
    states: ["Resume session","Finish notes","Sign & lock"],
    caption: "A filled button prioritizes the active visit. The outline keeps notes available. Sign & lock stays disabled until a mark is drawn."
  },
  orbit: {
    name: "ORBIT",
    story: "Dark surfaces keep the globe in focus. Blue identifies controls, while silver and orange distinguish the recent path from the predicted one.",
    colors: [
      ["Midnight", "#080D16", "Canvas", true],
      ["Navy", "#131E30", "Panels", true],
      ["Sky", "#60A5FA", "Controls"],
      ["Silver", "#E2E8F0", "Text & history"],
      ["Amber", "#FB923C", "Predicted path"]
    ],
    icons: [["M12 2v5m0 10v5M2 12h5m10 0h5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0","Locate"],["M3 18Q8 3 21 6m-4-3 4 3-3 4","Follow"],["M16 16l5 5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0","Inspect"]],
    states: ["Enable zoom","Open full screen ↗"],
    caption: "The filled control enables globe interaction. The outlined link opens a larger view. A blue outline around the globe signals when zoom is active."
  }
};

export default function BrandSystem({product}) {
  const {name,story,colors,icons,states,caption}=systems[product];
  const orbit=product==="orbit";
  const [notice,setNotice]=useState("");
  async function copy(hex){
    try {
      await navigator.clipboard.writeText(hex);
      setNotice("Copied "+hex);
    } catch {
      setNotice("Select and copy "+hex);
    }
  }
  return <section className="brand-board" aria-labelledby="brand-title" style={{"--brand":orbit?"#60A5FA":"#C58AB7","--base":colors[0][1]}}>
    <style>{styles}</style>
    <div className="bb-wrap">
      <h2 id="brand-title" className="text-2xl font-extrabold uppercase tracking-wider">Brand &amp; design system</h2>
      <p className="bb-story">{story}</p>
      <div className="bb-grid">
        <div>
          <h3>Color palette</h3>
          <div className="bb-hive">
            {colors.map(([label,hex,role,dark])=><button type="button" key={hex}
              aria-label={'Copy '+label+' '+hex+' for '+role} title={role}
              style={{backgroundColor:hex,color:dark?"#fff":"#10131D"}} onClick={()=>copy(hex)}>
              <strong>{label}</strong><code>{hex}</code>
            </button>)}
          </div>
          <p className="bb-hint" role="status">{notice||"Select a color to copy its HEX code."}</p>
        </div>
        <div className="bb-type" style={{fontFamily:orbit?"system-ui, sans-serif":"Inter, system-ui, sans-serif"}}>
          <h3>Typography</h3>
          <div className="bb-spec"><span aria-hidden="true">Aa</span><div><b>{orbit?"System sans":"Inter"}</b><br/>{orbit?"Monospace for data":"System fallback"}</div></div>
          <div className="bb-line"><b style={{fontSize:22}}>{orbit?"Satellite tracking":"Daily schedule"}</b><small>Heading</small></div>
          <div className="bb-line"><span>{orbit?"Follow the selected orbit":"Functional communication"}</span><small>Body</small></div>
          <div className="bb-line"><code>{orbit?"14:32:08 UTC":"00:30:24"}</code><small>Timer</small></div>
        </div>
      </div>
      <details>
        <summary>Icons, components &amp; states</summary>
        <div className="bb-grid">
          <div><h3>Iconography</h3><div className="bb-icons">{icons.map(([path,label])=><span key={label}>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>{label}
          </span>)}</div></div>
          <div><h3>{name} controls</h3>
            <div className="bb-controls">{states.map(label=><span key={label}>{label}</span>)}</div>
            <p>{caption}</p>
          </div>
        </div>
      </details>
    </div>
  </section>;
}

const styles=`
.brand-board{background:var(--pv-panel,#192238);color:var(--pv-ink,#f3f0eb);padding:56px 0}
.bb-wrap{max-width:1000px;padding:0 24px;margin:auto}
.bb-story{max-width:640px;margin:14px 0 32px;line-height:1.65}
.bb-grid{display:grid;grid-template-columns:1.12fr 1fr;gap:6%;align-items:start}
.bb-grid h3{font:700 12px/1.4 system-ui;letter-spacing:.14em;text-transform:uppercase}
.bb-hive{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;max-width:460px;margin:24px auto 12px;container-type:inline-size}
.bb-hive button{grid-column:span 2;aspect-ratio:.866;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;min-width:0;font:clamp(11px,3.6cqw,16px)/1.45 system-ui;padding:0}
.bb-hive button:nth-child(4){grid-column:2/span 2}
.bb-hive button:nth-child(n+4){margin-top:-27%}
.bb-hive code{font-size:clamp(10px,3.1cqw,13px)}
.bb-hive button:is(:hover,:focus-visible) strong{text-decoration:underline;text-underline-offset:3px}
.bb-hive button:focus-visible{outline:0;transform:scale(.93)}
.bb-hint,.bb-line small,.brand-board details p{font-size:13px;line-height:1.55;color:var(--pv-muted,#c3c7d3)}
.bb-hint{text-align:center;user-select:text}
.bb-spec{display:flex;align-items:center;gap:20px;margin:24px 0;padding:22px;background:var(--base);color:#fff;border-radius:16px;font-size:14px}
.bb-spec>span{font-size:clamp(58px,7vw,90px);line-height:1;color:var(--brand);letter-spacing:-.07em}
.bb-line,.brand-board summary,.bb-icons,.bb-controls{display:flex;align-items:center;gap:10px;justify-content:space-between;flex-wrap:wrap}
.bb-line, .brand-board details{border-top:1px solid var(--pv-line,#39425b)}
.bb-line{padding:12px 0}
.brand-board details{margin-top:32px;border-bottom:1px solid var(--pv-line,#39425b)}
.brand-board summary{padding:18px 0;cursor:pointer;font-weight:700}
.brand-board summary::after{content:'+';font-size:22px}
.brand-board details[open] summary::after{content:'−'}
.brand-board details .bb-grid{padding:12px 0 32px}
.bb-icons,.bb-controls{justify-content:flex-start;margin:20px 0 14px;font-size:13px}
.bb-icons{gap:22px}
.bb-icons svg{margin:0 auto 8px}
.bb-controls span{padding:10px 14px;border:1px solid;border-radius:12px;font-weight:bold}
.bb-controls span:first-child{background:var(--brand);color:#10131D;border-color:transparent}
.bb-controls span:nth-child(3){opacity:.55}
@media(max-width:760px){.bb-grid{grid-template-columns:1fr;gap:30px}.bb-wrap{padding:0 18px}.bb-spec{padding:18px}.bb-icons{gap:14px}}
`;
