import icons from "../../assets/images/growthmind-icons.png";
import ColorSwatch from "../ColorSwatch";

const greens = [
  { name: "Primary", hex: "#72882B" },
  { name: "Tint #1", hex: "#567120" },
  { name: "Tint #2", hex: "#3A5A15" },
];

const golds = [
  { name: "Background", hex: "#FFF1C9" },
  { name: "Secondary", hex: "#FFC043" },
  { name: "Supporting", hex: "#C27114" },
  { name: "Accent", hex: "#914D12" },
];

export default function GrowthMindStyleGuide() {
  return (
    <section className="bg-[#202024] py-14 md:py-16">
      <div className="max-w-[62.5rem] mx-auto px-6">
        <h2
          className="font-extrabold text-2xl uppercase tracking-wider text-slate-100 mb-8"
        >
          BRAND &amp; DESIGN SYSTEM
        </h2>

        <div
          className="mb-8"
        >
          <div
            className="text-6xl text-[#b6c9a7] mb-6"
            style={{ fontFamily: "'Pacifico', cursive" }}
          >
            Aa
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">Logo</p>
              <p className="font-medium text-slate-100">Pacifico Regular</p>
              <p className="text-slate-300 mt-1">62px · line-height 1.1</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">Headings</p>
              <p className="font-medium text-slate-100">Mukta Vaani 800 / 600 / 400</p>
              <p className="text-slate-300 mt-1">32 / 24 / 20 / 16px</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">Body</p>
              <p className="font-medium text-slate-100">Mukta Vaani Light 300</p>
              <p className="text-slate-300 mt-1">14px · line-height 1.6</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">Indicia</p>
              <p className="font-medium text-slate-100">Merriweather Regular</p>
              <p className="text-slate-300 mt-1">12px · line-height 1.6</p>
            </div>
          </div>
        </div>

        <div
          className="mb-8"
        >
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 mb-3">Growth</p>
              <div className="flex gap-3 flex-wrap">
                {greens.map((c) => (
                  <div key={c.hex} className="text-center">
                    <ColorSwatch
                      className="block w-16 h-16 shadow-sm mb-2 [clip-path:polygon(25%_0%,75%_0%,100%_50%,75%_100%,25%_100%,0%_50%)]"
                      hex={c.hex}
                    />
                    <p className="text-xs text-slate-300">{c.name}</p>
                    <p className="text-[11px] text-slate-400">{c.hex}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 mb-3">Warmth</p>
              <div className="flex gap-3 flex-wrap">
                {golds.map((c) => (
                  <div key={c.hex} className="text-center">
                    <ColorSwatch
                      className="block w-16 h-16 rounded-lg shadow-sm mb-2 border border-black/5"
                      hex={c.hex}
                    />
                    <p className="text-xs text-slate-300">{c.name}</p>
                    <p className="text-[11px] text-slate-400">{c.hex}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
        >
          <p className="text-xs uppercase tracking-wide text-slate-400 mb-5">Iconography</p>
          <img
            src={icons}
            alt="GrowthMind original iconography set"
            className="block w-full max-w-3xl h-auto rounded-xl bg-[#ebe9e1] p-3"
          />
        </div>
      </div>
    </section>
  );
}
