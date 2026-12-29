import { SiteFooter, SiteHeader } from "../components/SiteChrome";

type TeamLead = {
  name: string;
  role: string;
  course: string;
  image: string;
};

const leadGroups: { name: string; category: string; tier: "management" | "technical"; leads: TeamLead[] }[] = [
  {
    name: "Management",
    category: "SOCIETY LEADERSHIP",
    tier: "management",
    leads: [
      { name: "Jan van der Kuyl", role: "President", course: "4th Year · Computer Science & Physics", image: "/media/team-leads/jan-van-der-kuyl.jpg" },
      { name: "Kameran Russell", role: "Treasurer", course: "4th Year · Mathematics", image: "/media/team-leads/kameran-russell.jpg" },
      { name: "Nicholas Tan", role: "Operations Lead", course: "4th Year · Mechanical Engineering", image: "/media/team-leads/nicholas-tan.jpg" },
      { name: "Grace Rieu-Clarke", role: "Outreach Lead", course: "4th Year · Electrical & Mechanical Engineering", image: "/media/team-leads/grace-rieu-clarke.jpg" },
      { name: "Jeannie Leung", role: "Marketing & Sponsorship", course: "4th Year · Mechanical Engineering", image: "/media/team-leads/jeannie-leung.jpg" },
      { name: "Fraser MacIntosh", role: "Wellbeing Lead", course: "3rd Year · Mechanical Engineering", image: "/media/team-leads/fraser-macintosh.jpg" },
      { name: "Tom Chad", role: "Wellbeing", course: "4th Year · Mechanical Engineering", image: "/media/team-leads/tom-chad-wellbeing.png" },
    ],
  },
  {
    name: "Sounding Rocket",
    category: "PROJECT GALVAN",
    tier: "technical",
    leads: [
      { name: "Ayushman Kar", role: "Sounding Rocket Lead", course: "5th Year · Electrical & Electronics Engineering", image: "/media/team-leads/ayushman-kar.png" },
      { name: "Nick Pabst", role: "Sounding Rocket Lead", course: "4th Year · Electrical & Mechanical Engineering", image: "/media/team-leads/nick-pabst.jpg" },
    ],
  },
  {
    name: "Payload",
    category: "PROJECT AETHERIAL",
    tier: "technical",
    leads: [
      { name: "Domagoj Anticic", role: "Payload Lead", course: "4th Year · BSc Physics", image: "/media/team-leads/domagoj-anticic.png" },
      { name: "Angelo Arwen", role: "Payload Lead", course: "4th Year · Electronics & Computer Science", image: "/media/team-leads/angelo-arwen.jpg" },
    ],
  },
  {
    name: "Research & Development",
    category: "ADVANCED CONCEPTS",
    tier: "technical",
    leads: [
      { name: "Tom Chad", role: "Dynamis Lead", course: "4th Year · Mechanical Engineering", image: "/media/team-leads/tom-chad-dynamis.png" },
      { name: "James Crafts", role: "Dynamis Lead", course: "2nd Year · Chemical Engineering", image: "/media/team-leads/james-crafts.jpg" },
      { name: "Logan Clark", role: "XENITH Lead", course: "3rd Year · Mechanical Engineering", image: "/media/team-leads/logan-clark.png" },
      { name: "Carla Maestro-Maset", role: "XENITH Lead", course: "2nd Year · Electrical & Mechanical Engineering", image: "/media/team-leads/carla-maestro-maset.jpg" },
      { name: "Colin Taylor", role: "XENITH Lead", course: "2nd Year · Mechanical Engineering", image: "/media/team-leads/colin-taylor.jpg" },
    ],
  },
];

export default function TeamsPage() {
  return <main>
    <SiteHeader/>
    <section className="page-hero teams-hero">
      <div>
        <p className="eyebrow"><span/> 2026—27 PROGRAMME</p>
        <h1>THE TEAM<br/><em>THIS YEAR.</em></h1>
        <p>Meet the students leading Endeavour’s technical programmes, operations, outreach and partnerships this year.</p>
      </div>
    </section>

    <section className="lead-directory">
      {leadGroups.map((group, groupIndex) => <section className={`lead-group lead-group-${groupIndex + 1} lead-group-${group.tier}`} key={group.name}>
        <header>
          <p>{String(groupIndex + 1).padStart(2, "0")} / {group.tier === "management" ? "EXECUTIVE LAYER" : "TECHNICAL DIVISION"}</p>
          <h2>{group.name}</h2>
          <span>{group.category} · {String(group.leads.length).padStart(2, "0")} LEADS</span>
        </header>
        <div className="lead-grid">
          {group.leads.map((lead, leadIndex) => {
            const leadNumber = leadGroups
              .slice(0, groupIndex)
              .reduce((total, previousGroup) => total + previousGroup.leads.length, 0) + leadIndex + 1;
            return <article className="lead-card" key={`${group.name}-${lead.name}-${lead.role}`}>
              <div className="lead-portrait">
                <img src={lead.image} alt={`${lead.name}, ${lead.role}`}/>
                <span>{String(leadNumber).padStart(2, "0")}</span>
              </div>
              <div className="lead-copy">
                <p>{lead.role}</p>
                <h3>{lead.name}</h3>
                <span>{lead.course}</span>
              </div>
            </article>;
          })}
        </div>
      </section>)}
    </section>
    <SiteFooter/>
  </main>;
}
