import { useState, useEffect } from "react";
import { geoOrthographic, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import world from "world-atlas/land-110m.json";
import { json2satrec, propagate, gstime, eciToGeodetic, degreesLat, degreesLong } from "satellite.js";

const land = feature(world, world.objects.land);
const grid = geoGraticule10();
const epoch = "2026-12-19T09:00:00Z";
// Synthetic elements match ORBIT's fixture profiles. No network retrieval.
const satellites = [
  ["ISS", 25544, 15.5, 51.6, 23],
  ["GPS BIII-1", 43873, 2.0056, 55, 113],
  ["Starlink 1008", 44714, 15.2, 53, 173],
].map(([name,id,motion,inclination,node]) => ({
  name, record: json2satrec({
    NORAD_CAT_ID:id, EPOCH:epoch, MEAN_MOTION:motion, INCLINATION:inclination,
    RA_OF_ASC_NODE:node, ECCENTRICITY:0.001, ARG_OF_PERICENTER:10,
    MEAN_ANOMALY:1, BSTAR:0, MEAN_MOTION_DOT:0, MEAN_MOTION_DDOT:0
  })
}));

function position(record, minute) {
  const date = new Date(Date.parse(epoch) + minute * 60000);
  const { longitude, latitude, height } = eciToGeodetic(propagate(record,date).position, gstime(date));
  return [degreesLong(longitude), degreesLat(latitude), height];
}

export default function OrbitTracker() {
  const [selected, choose] = useState(0);
  const [minute, seek] = useState(60);
  const [playing, play] = useState(false);
  useEffect(() => {
    if (location.hash === "#tracker" || new URLSearchParams(location.search).get("demo") === "1") {
      document.getElementById("tracker").scrollIntoView({behavior:"instant"});
    }
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => seek(t => Math.min(180,t+1)), 1000);
    return () => clearInterval(timer);
  }, [playing]);
  useEffect(() => { if (minute === 180) play(false); }, [minute]);

  const { name, record } = satellites[selected];
  const [lon, lat, altitude] = position(record,minute);
  const path = geoPath(geoOrthographic().translate([200,200]).scale(185).rotate([-lon,-lat]));
  const track = start => path({type:"LineString", coordinates:Array.from({length:31},(_,i)=>position(record,start+i).slice(0,2))});
  const time = new Date(Date.parse(epoch)+minute*60000).toISOString().slice(11,16);
  return <section id="tracker" aria-labelledby="track-title" className="scroll-mt-24 bg-[#080d16] text-slate-100 px-4 py-6">
    <div className="mx-auto max-w-5xl grid items-center md:grid-cols-2 gap-4 md:gap-10">
      <div>
        <p className="text-sm font-semibold text-blue-300">Simulation · 19 Dec 2026</p>
        <h2 id="track-title" className="text-2xl mt-1 font-bold">Track a satellite</h2>
        <p className="text-slate-300 mt-2">Drag the time slider to see where the satellite travels. The dot stays centered as Earth turns beneath it.</p>
        <label className="block mt-4 text-sm">Satellite
          <select value={selected} onChange={e=>choose(Number(e.target.value))} className="block mt-1 min-h-11 text-base w-full rounded-lg border border-slate-500 bg-[#131e30] px-3">
            {satellites.map((sat,i)=><option key={sat.name} value={i}>{sat.name}</option>)}
          </select>
        </label>
        <div className="flex gap-3 items-center mt-3">
          <button className="bg-blue-300 text-slate-950 rounded-lg font-bold min-h-11 w-24" onClick={()=>{
            if (minute===180) seek(0);
            play(!playing);
          }}>{playing?"Pause":minute===180?"Replay":"Play"}</button>
          <label className="grow text-sm tabular-nums">Simulation time · {time} UTC
            <input type="range" min="0" max="180" value={minute} aria-valuetext={time+" UTC"} onChange={e=>{play(false);seek(Number(e.target.value));}} className="block h-8 w-full accent-blue-300"/>
          </label>
        </div>
        <div className="grid grid-cols-3 text-sm mt-3 tabular-nums">
          {[["Altitude",Math.round(altitude)+" km"],["Latitude",Math.abs(lat).toFixed(1)+"° "+(lat<0?"S":"N")],["Longitude",Math.abs(lon).toFixed(1)+"° "+(lon<0?"W":"E")]].map(([key,value])=>
            <div key={key}><span className="text-slate-400">{key}</span><strong className="block">{value}</strong></div>)}
        </div>
        <p className="mt-4 text-sm text-slate-300">Sample orbit fixed at 09:00 UTC. Moving the clock recalculates the position from the same data.</p>
      </div>
      <figure className="max-md:row-start-1">
        <svg role="img" aria-label={name+" simulated ground track at "+time+" UTC"} viewBox="0 0 400 400" className="mx-auto w-full h-[min(31svh,75vw)] md:h-auto">
          <defs><radialGradient id="sea" cx=".38" cy=".32" r=".72"><stop stopColor="#224671"/><stop offset="1" stopColor="#081729"/></radialGradient></defs>
          <circle cx="200" cy="200" r="185" fill="url(#sea)" stroke="#6fa9de"/>
          <path d={path(land)} fill="#528e9e"/>
          <path d={path(grid)} fill="none" stroke="#c7edff" strokeOpacity=".17"/>
          <path d={track(minute-30)} fill="none" stroke="#fff" strokeDasharray="5 5" strokeWidth="2"/>
          <path d={track(minute)} fill="none" stroke="#ffc36b" strokeWidth="3"/>
          <circle cx="200" cy="200" r="8" stroke="#091424" strokeWidth="3" fill="#ffc36b"/>
        </svg>
        <figcaption className="text-center text-sm">Past 30 min · <span className="text-amber-300">Next 30 min</span></figcaption>
      </figure>
    </div>
  </section>;
}
