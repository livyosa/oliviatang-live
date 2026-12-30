import { useState } from "react";
import ColorSwatch from "../components/ColorSwatch";
import growthmindIcons from "../assets/images/growthmind-icons.png";

/*! SVGs exported from ABA Companion’s lucide-react package.
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const systems = {
  growthmind: {
    name: "GrowthMind",
    story: "A palette of green and warm gold reflects growth and warmth.",
    colors: [
      ["Primary", "#72882B", "Growth"],
      ["Tint #1", "#567120", "Growth", true],
      ["Tint #2", "#3A5A15", "Growth", true],
      ["Background", "#FFF1C9", "Warmth"],
      ["Secondary", "#FFC043", "Warmth"],
      ["Supporting", "#C27114", "Warmth"],
      ["Accent", "#914D12", "Warmth", true]
    ],
    typography: [
      ["Logo", "Pacifico Regular", "62px · line-height 1.1"],
      ["Headings", "Mukta Vaani 800 / 600 / 400", "32 / 24 / 20 / 16px"],
      ["Body", "Mukta Vaani Light 300", "14px · line-height 1.6"],
      ["Indicia", "Merriweather Regular", "12px · line-height 1.6"]
    ]
  },
  aba: {
    name: "ABA Companion",
    story: "Plum highlights primary actions. Icons and labels communicate session status.",
    colors: [
      ["Charcoal", "#171419", "Dark canvas", true],
      ["Plum", "#80426F", "Primary action", true],
      ["Mauve", "#C58AB7", "Dark mode action"],
      ["Lavender", "#F2E4F8", "Active surface"],
      ["Ivory", "#FBF8F3", "Light canvas"]
    ],
    icons: [
      [<><path d="M8 2v3"></path><path d="M16 2v3"></path><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path><path d="M8 13h.01"></path><path d="M12 13h.01"></path><path d="M16 13h.01"></path><path d="M8 17h.01"></path><path d="M12 17h.01"></path><path d="M16 17h.01"></path></>, "Scheduled"],
      [<><line x1="10" x2="14" y1="2" y2="2"></line><line x1="12" x2="15" y1="14" y2="11"></line><circle cx="12" cy="14" r="8"></circle></>, "In progress"],
      [<><path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"></path><path d="M14.487 7.858A1 1 0 0 1 14 7V2"></path><path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"></path><path d="M8 18h1"></path></>, "Note pending"],
      [<><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></>, "Completed"],
      [<><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></>, "Overdue"],
      [<><circle cx="12" cy="16" r="1"></circle><rect x="3" y="10" width="18" height="12" rx="2"></rect><path d="M7 10V7a5 5 0 0 1 10 0v3"></path></>, "Locked"],
      [<><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></>, "Location"],
      [<><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6h4"></path></>, "Session time"]
    ],
    states: ["Resume session","Finish notes","Sign & lock"],
    caption: "Primary actions stand out. Sign & lock requires a signature."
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
    icons: [
      [<><path d="M3 12h.01" />
  <path d="M3 18h.01" />
  <path d="M3 6h.01" />
  <path d="M8 12h13" />
  <path d="M8 18h13" />
  <path d="M8 6h13" /></>,"Catalog"],
      [<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" /></>,"Reset view"],
      [<><circle cx="11" cy="11" r="8" />
  <line x1="21" x2="16.65" y1="21" y2="16.65" />
  <line x1="11" x2="11" y1="8" y2="14" />
  <line x1="8" x2="14" y1="11" y2="11" /></>,"Zoom in"],
      [<><circle cx="11" cy="11" r="8" />
  <line x1="21" x2="16.65" y1="21" y2="16.65" />
  <line x1="8" x2="14" y1="11" y2="11" /></>,"Zoom out"],
      [<circle cx="12" cy="12" r="4.5" stroke="#131E30" fill="white"/>,"Satellite"],
      [<circle cx="12" cy="12" r="7.5" stroke="white" strokeWidth="1" fill="#60A5FA"/>,"Selected"],
      [<path d="M2 17Q11 5 22 7" stroke="#E2E8F0"/>,"Past path"],
      [<path d="M2 17Q11 5 22 7" stroke="#FB923C"/>,"Predicted"]
    ],
    states: ["Lock controls","Open full screen"],
    caption: "Lock controls makes the page easier to scroll; Enable controls restores globe interaction. The outlined link opens a larger view."
  }
};

export default function BrandSystem({product}) {
  const {name,story,colors,icons,states,caption,typography}=systems[product];
  const growthmind=product==="growthmind";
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
  return <section className="brand-board" aria-labelledby="brand-title" style={{"--brand":growthmind?"#b6c9a7":orbit?"#60A5FA":"#C58AB7","--base":growthmind?"#243326":colors[0][1]}}>
    <style>{styles}</style>
    <div className="bb-wrap">
      <h2 id="brand-title" className="text-2xl font-extrabold uppercase tracking-wider">Brand &amp; design system</h2>
      <p className="bb-story">{story}</p>
      <div className="bb-grid">
        <div>
          <h3>Color palette</h3>
          <div className={"bb-hive"+(growthmind?" bb-hive--seven":"")}>
            {colors.map(([label,hex,role,dark])=><button type="button" key={hex}
              aria-label={'Copy '+label+' '+hex+' for '+role} title={role}
              onClick={()=>copy(hex)}>
              <ColorSwatch hex={hex} label={label} dark={dark} className="absolute inset-0 block h-full w-full" />
              <span className="sr-only">{label} {hex}</span>
            </button>)}
          </div>
          {growthmind && <p className="bb-hint">Growth: primary and tints · Warmth: background, secondary, supporting and accent.</p>}
          <p className="bb-hint" role="status">{notice||"Select a color to copy its HEX code."}</p>
        </div>
        <div className="bb-type" style={{fontFamily:orbit?"system-ui, sans-serif":"DM Sans, system-ui, sans-serif"}}>
          <h3>Typography</h3>
          <div className="bb-spec"><span aria-hidden="true" style={growthmind?{fontFamily:"Pacifico, cursive"}:undefined}>Aa</span><div><b>{growthmind?"Pacifico Regular":orbit?"System sans":"DM Sans"}</b><br/>{growthmind?"Mukta Vaani · Merriweather":orbit?"Monospace for data":"System sans-serif fallback"}</div></div>
          {growthmind?typography.map(([role,font,spec])=><div className="bb-line" key={role}><div><small>{role}</small><p className="font-semibold">{font}</p></div><small>{spec}</small></div>):(orbit?[
            ["ORBIT",19,650,"Wordmark"],
            ["Satellite monitor",16,600,"Semibold"],
            ["Follow",14,400,"Regular"],
            ["14:32:08 UTC",13,400,"Monospace"]
          ]:[
            ["Daily schedule",24,700,"Bold"],
            ["Client tools",16,700,"Bold"],
            ["Trial progress",14,400,"Regular"],
            ["00:30:24",18,400,"Monospace"]
          ]).map(([text,size,weight,style])=><div className="bb-line" key={text}>
            <span style={{fontSize:size,fontWeight:weight,letterSpacing:style==="Wordmark"?".24em":"normal",
              fontFamily:style==="Monospace"?"ui-monospace, Consolas, monospace":"inherit"}}>{text}</span>
            <small>{size} px · {style} {weight}</small>
          </div>)}
        </div>
      </div>
      <details>
        <summary>{growthmind?"Iconography":"Icons, components & states"}</summary>
        {growthmind?<div className="mt-5 mb-6"><img src={growthmindIcons} alt="GrowthMind original iconography set" className="block w-full max-w-3xl h-auto rounded-xl bg-[#ebe9e1] p-3" /></div>:<div className="bb-grid">
          <div><h3>{orbit?"Lucide icons & map symbols":"Iconography · Lucide"}</h3><div className="bb-icons">{icons.map(([path,label])=><span key={label}>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={orbit?1.7:2} strokeLinecap="round" strokeLinejoin="round">{path}</svg>{label}
          </span>)}</div></div>
          <div><h3>{name} controls</h3>
            <div className="bb-controls">{states.map(label=><span key={label}>{label}</span>)}</div>
            <p>{caption}</p>
          </div>
        </div>}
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
.bb-hive button{position:relative;grid-column:span 2;aspect-ratio:.866;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;min-width:0;font:clamp(11px,3.6cqw,16px)/1.45 system-ui;padding:0}
.bb-hive button:nth-child(4){grid-column:2/span 2}
.bb-hive button:nth-child(n+4){margin-top:-27%}
.bb-hive--seven button:nth-child(1){grid-row:1;grid-column:2/span 2}
.bb-hive--seven button:nth-child(2){grid-row:1;grid-column:4/span 2}
.bb-hive--seven button:nth-child(3){grid-row:2;grid-column:1/span 2}
.bb-hive--seven button:nth-child(4){grid-row:2;grid-column:3/span 2}
.bb-hive--seven button:nth-child(5){grid-row:2;grid-column:5/span 2}
.bb-hive--seven button:nth-child(6){grid-row:3;grid-column:2/span 2}
.bb-hive--seven button:nth-child(7){grid-row:3;grid-column:4/span 2}
.bb-hive--seven button:nth-child(n+3){margin-top:-27%}
.bb-hive button:hover{transform:scale(.98)}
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
.bb-grid .bb-icons{display:grid;grid-template-columns:repeat(4,1fr);text-align:center;gap:18px 4px;background:var(--base);color:white;padding:20px 8px;border-radius:14px}
@media(max-width:460px){.bb-grid .bb-icons{grid-template-columns:repeat(2,1fr)}}
.bb-icons svg{margin:0 auto 8px}
.bb-controls span{padding:10px 14px;border:1px solid;border-radius:12px;font-weight:bold}
.bb-controls span:first-child{background:var(--brand);color:#10131D;border-color:transparent}
.bb-controls span:nth-child(3){opacity:.55}
@media(max-width:760px){.bb-grid{grid-template-columns:1fr;gap:30px}.bb-wrap{padding:0 18px}.bb-spec{padding:18px}.bb-icons{gap:14px}}
`;
