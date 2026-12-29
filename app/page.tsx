import Link from "next/link";
import { ArrowDown, ArrowUpRight, Rocket, Satellite, FlaskConical } from "lucide-react";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { currentTeams } from "./site-data";

export default function Home() {
  return <main>
    <SiteHeader />
    <section className="hero home-hero">
      <img className="hero-space" src="/media/earth-horizon.jpg" alt="Earth's curved horizon beneath a star field" />
      <div className="stars stars-a"/><div className="stars stars-b"/><div className="hero-orbit"/>
      <div className="hero-copy"><p className="eyebrow"><span/> UNIVERSITY OF EDINBURGH</p><h1>WE BUILD<br/><em>BEYOND.</em></h1><p className="hero-deck">A student-led aerospace programme designing rockets, engines, spacecraft and experiments at the edge of what a university team can do.</p><div className="hero-actions"><Link className="button button-primary" href="/teams">EXPLORE OUR TEAMS <ArrowDown size={18}/></Link><Link className="text-link" href="/media">Explore the gallery ↗</Link></div></div>
      <div className="hero-telemetry" aria-hidden="true"><p>MISSION / 26—27</p><p>55.9533° N</p><p>003.1883° W</p><div><span/></div></div>
    </section>

    <section className="home-intro manifesto-video"><video className="manifesto-background" src="/media/sdr-launch-ground.mp4" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}/><p className="section-index">00 / MANIFESTO</p><div><p className="kicker">OUR MISSION</p><h2>IGNITE BRITISH<br/>ROCKETRY.</h2></div><div className="intro-copy"><p>Endeavour is where students turn theory into flight hardware. We design. We manufacture. We test. We fail intelligently. Then we launch again.</p><Link href="/about">READ OUR STORY <ArrowUpRight size={17}/></Link></div></section>

    <section className="home-programme"><header><p className="section-index">01 / CURRENT PROGRAMME</p><h2>THREE TECHNICAL TEAMS.<br/>ONE TRAJECTORY.</h2><Link href="/teams">VIEW ALL TEAMS <ArrowUpRight size={17}/></Link></header><div className="programme-grid">{currentTeams.slice(0,3).map((team,i) => { const Icon = [Rocket,Satellite,FlaskConical][i]; return <Link className="programme-card" href="/teams" key={team.name}><img src={team.image} alt=""/><div><Icon size={21}/><p>{team.category}</p><h3>{team.name}</h3><span>{team.summary}</span></div></Link>})}</div></section>

    <section className="home-archive"><div><p className="section-index">02 / FLIGHT HERITAGE</p><h2>EVERY MISSION<br/>LEAVES A TRACE.</h2><p>Explore the vehicles, engines, aircraft and control systems built by Endeavour teams across previous seasons.</p><Link className="button button-primary" href="/projects">OPEN PROJECT ARCHIVE <ArrowUpRight size={18}/></Link></div><div className="archive-years"><span>2026—27</span><span>2025—26</span><span>2024—25</span></div></section>
    <section className="home-field"><div className="home-field-copy"><p className="section-index">03 / LATEST FROM THE FIELD</p><h2>BUILT HERE.<br/>FLOWN OUT THERE.</h2><p>The 2025–26 archive captures the full operating loop: prepare the vehicle, work the range, recover the hardware and inspect what came home.</p><Link href="/media">VIEW THE FIELD ARCHIVE <ArrowUpRight size={17}/></Link></div><div className="home-field-images"><img src="/media/recent/irw-rail-team.jpg" alt="Endeavour members preparing a launch rail"/><img src="/media/recent/irw-rocket-on-rail.jpg" alt="A rocket mounted on the launch rail"/><img src="/media/recent/splinter-recovery-electronics.jpg" alt="Project Splinter recovery electronics under inspection"/></div></section>
    <SiteFooter/>
  </main>;
}
