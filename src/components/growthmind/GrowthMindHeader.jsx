export default function GrowthMindHeader() {
 return <header className="case-nav-header"><nav aria-label="Main" className="case-nav"><a href="/" aria-label="Olivia Tang home" className="case-brand">OT<span>✦</span></a><div className="case-nav-links">{[["Work","work"],["About","about"],["Contact","contact"]].map(([label,id])=><a key={id} href={"/"+id}>{label}</a>)}</div></nav></header>;
}
