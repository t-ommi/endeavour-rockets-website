export type Project = {
  name: string;
  category: string;
  summary: string;
  detail: string;
  image: string;
  secondaryImage?: string;
  stats: string[];
  status: string;
};

export const currentTeams: Project[] = [
  { name: "Sounding Rocket", category: "Project Galvan", summary: "Endeavour’s first competition-scale SRAD liquid rocket.", detail: "A unified vehicle programme bringing aero-propulsion, recovery, avionics, software and payload together for the 30,000 ft liquid category at IREC 2027.", image: "/media/sounding-rocket-team.png", stats: ["IREC 2027", "30,000 ft · Liquid", "~35 members"], status: "ACTIVE 26/27" },
  { name: "Payload", category: "Project Aetherial", summary: "Endeavour’s payload team, from atmospheric instruments to compact spacecraft.", detail: "The team unites flight science and spacecraft development through experiments, the iSpex-derived spectropolarimeter and a modular PocketQube platform for remote sensing and future flight heritage.", image: "/media/payload-field-team.png", secondaryImage: "/media/payload-hardware.png", stats: ["Spectropolarimetry", "PocketQube", "Flight science"], status: "ACTIVE 26/27" },
  { name: "Research & Development", category: "Advanced concepts", summary: "One team for Endeavour’s most experimental technologies.", detail: "Dynamis, B-Star, XENITH and Fingal now sit within R&D, covering throttleable propulsion, active control, electric propulsion and landing demonstrators.", image: "/media/rnd-flight-hardware.png", stats: ["Dynamis", "B-Star", "XENITH · Fingal"], status: "ACTIVE 26/27" },
  { name: "Outreach", category: "Education", summary: "Hands-on rocketry for schools and communities.", detail: "Workshops, UKROC mentoring and public activities delivered with technical-team support to make aerospace accessible to every age group.", image: "/media/outreach-showcase.jpg", stats: ["4 UKROC teams", "All reached regionals", "Ages 2–70"], status: "ACTIVE 26/27" },
  { name: "Marketing & Sponsorship", category: "Mission support", summary: "The partnerships and stories that make every mission possible.", detail: "Sponsorship, supplier relationships, content, events and public communication connect Endeavour’s engineering with the people who support it.", image: "/media/teams/marketing-exhibition.png", secondaryImage: "/media/teams/marketing-showcase.png", stats: ["Partnerships", "Content", "Events"], status: "ACTIVE 26/27" },
];

export const archive: Record<string, Project[]> = {
  "2025–26": [
    { name: "Splinter", category: "Competition rocketry", summary: "Launch 4 Change winner with a supersonic climate-science mission.", detail: "Shredder reached 4.2 km and Mach 1.16 on an L1115 motor, streamed live telemetry and video, and returned the launch vehicle in perfect condition. Its independently deployed spectropolarimeter payload measured the optical properties needed to build vertical aerosol profiles.", image: "/media/recent/l4c-mission-ops.jpg", secondaryImage: "/media/recent/l4c-airframe-integration.jpg", stats: ["1st at L4C", "4.2 km", "Mach 1.16"], status: "PAST PROJECT" },
    { name: "Gadget", category: "Liquid propulsion · TVC", summary: "Gizmo engine development paired with the Widget thrust-vector-control platform.", detail: "The team developed a 2 kN regeneratively cooled engine and a gimballed thrust plate, supported by design reviews, purchasing records and regular technical meetings.", image: "/media/recent/irw-flight-hardware.jpg", stats: ["2 kN target", "Regenerative cooling", "Thrust vectoring"], status: "FOLDED INTO R&D" },
    { name: "Pegasus", category: "Flight propulsion", summary: "A flight-ready liquid propulsion stack and the Cerberus multi-chamber engine.", detail: "Pegasus worked on tanks, feed systems, ignition, ablative chambers and a three-chamber Race 2 Space engine concept targeting roughly 6 kN total thrust.", image: "/media/maxwell-engine.png", stats: ["Cerberus", "~6 kN target", "Race 2 Space"], status: "LEGACY PROGRAMME" },
    { name: "Selidor", category: "Ground systems", summary: "A staged liquid-engine test stand and operations programme.", detail: "Selidor integrated structure, fluid panels, purge, control, wiring and data acquisition to create Endeavour’s pathway toward independent hotfire testing.", image: "/media/test-stand.png", stats: ["DAQ", "Fluid systems", "Hotfire operations"], status: "LEGACY PROGRAMME" },
    { name: "A-StaR", category: "Active control", summary: "Repeatable training rockets for avionics, simulation and active-stabilisation work.", detail: "A-StaR succeeded Bayes with small launch vehicles, flight computers, PID canards, grid fins and a stronger emphasis on regular testing and member training.", image: "/media/astar-field-team.png", stats: ["PID control", "Grid fins", "Training launches"], status: "FOLDED INTO R&D" },
  ],
  "2019–25": [
    { name: "Darwin", category: "Competition rocketry", summary: "ADA-II and the ASIMOV test programme developed recovery, avionics, structures and payloads.", detail: "Darwin’s approximately 30 members used smaller rockets to test systems before integrating a 3 km competition mission with dual deployment and a deployable rover payload.", image: "/media/history/old-site/darwin-euroc-award.jpg", stats: ["ADA-II", "3 km mission", "~30 members"], status: "PAST PROJECT" },
    { name: "Maxwell", category: "Liquid propulsion", summary: "The society’s bipropellant engine team and predecessor to later propulsion programmes.", detail: "After WeeMaxwell achieved a 26-second hotfire, Maxwell pursued a 2.5 kN nitrous oxide and isopropyl alcohol engine, piston tanks and an integrated test system.", image: "/media/history/old-site/maxwell-minimaxwell.png", stats: ["26 s hotfire", "2.5 kN target", "Best Biprop"], status: "PAST PROJECT" },
    { name: "Rankine", category: "Uncrewed aircraft", summary: "A fixed-wing autonomous aircraft for the IMechE UAS Challenge.", detail: "A 36-member multidisciplinary team developed a payload-focused aircraft with avionics, simulations, ground systems and a formal concept-to-flight review process.", image: "/media/history/rankine-flightline.png", stats: ["36 members", "3.36 kg payload", "20 km design range"], status: "PAST PROJECT" },
    { name: "Bayes", category: "Active control", summary: "Endeavour’s early active-flight-control and onboard data programme.", detail: "Bayes flew a datalogger on Starscout to roughly 750 m, recovering orientation and altitude data while exploring actively controlled test vehicles.", image: "/media/history/old-site/bayes-field-team.jpg", stats: ["~750 m flight", "Flight datalogger", "Active control"], status: "PAST PROJECT" },
  ],
};

export const mediaItems = [
  { title: "Selidor test fire", type: "ENGINE TEST", src: "/media/selidor-test-fire.mp4", poster: "/media/test-stand.png", year: "2025–26" },
  { title: "Sounding rocket launch", type: "FLIGHT", src: "/media/sdr-launch-ground.mp4", poster: "/media/team-launch-day.jpg", year: "2025–26" },
  { title: "Mach 26 recovery", type: "RECOVERY", src: "/media/mach26-recovery.mp4", poster: "/media/earth-horizon.jpg", year: "2025–26" },
];

const l4cGalleryFiles = ["img_1444.jpg","img_1452.jpg","img_1455.jpg","img_1462.jpg","img_1463.jpg","img_1468.jpg","img_1477.jpg","img_1478.jpg","img_1480.jpg","img_1485.jpg","img_1487.jpg","img_1490.jpg","img_1493.jpg","img_1494.jpg","img_1498.jpg","img_1502.jpg","img_1509.jpg","img_1512.jpg","img_1515.jpg","img_1517.jpg","img_1522.jpg","img_1528.jpg","img_1529.jpg","img_1532.jpg","img_1533.jpg","img_1534.jpg","img_1535.jpg","img_1536.jpg","img_1538.jpg","img_1547.jpg","img_1558.jpg","img_1562.jpg"];

export const recentPhotos = [
  { src: "/media/recent/l4c-mission-ops.jpg", alt: "An Endeavour member operating live video systems beside flight hardware", caption: "Mission operations", detail: "Live video and telemetry preparation during the Launch 4 Change campaign." },
  { src: "/media/recent/l4c-airframe-integration.jpg", alt: "Endeavour members integrating hardware into the Shredder airframe", caption: "Shredder integration", detail: "The team works through final airframe integration in the field." },
  { src: "/media/recent/l4c-shredder-airframe.jpg", alt: "Shredder launch vehicle airframe resting on stands", caption: "Shredder", detail: "The Launch 4 Change vehicle returned Endeavour to in-house composite manufacturing." },
  { src: "/media/recent/l4c-live-video-ops.jpg", alt: "An Endeavour member configuring the live video system on a laptop", caption: "Live video", detail: "The SRAD avionics stack demonstrated live telemetry and video streaming." },
  ...l4cGalleryFiles.map((file,index) => ({ src: `/media/recent/l4c-gallery/${file}`, alt: `Endeavour at the Launch 4 Change field campaign, photograph ${index+5}`, caption: "Launch 4 Change", detail: `Field record ${String(index+5).padStart(2,"0")} from the 2026 campaign.` })),
  { src: "/media/recent/irw-launch-line.jpg", alt: "A row of launch rails and rockets in a remote grassland launch area", caption: "Launch line", detail: "Vehicles and ground equipment staged for the IRW field campaign." },
  { src: "/media/recent/irw-rail-team.jpg", alt: "Endeavour members preparing a rocket on its launch rail", caption: "Pad preparation", detail: "The team completes checks around the rail before flight." },
  { src: "/media/recent/irw-rocket-on-grass.jpg", alt: "A large black and white rocket laid out on grass before launch", caption: "Flight line inspection", detail: "A vehicle laid out for access and final preparation." },
  { src: "/media/recent/irw-rail-wiring.jpg", alt: "Two team members connecting wiring at the base of a launch rail", caption: "Ignition wiring", detail: "Hands-on integration at the pad." },
  { src: "/media/recent/irw-spotters.jpg", alt: "Endeavour members tracking activity across the launch field", caption: "Range operations", detail: "Field observation and laptop-based support during the campaign." },
  { src: "/media/recent/irw-flight-hardware.jpg", alt: "Black and white rocket airframe resting on support stands", caption: "Flight hardware", detail: "Airframe and fin assembly ready for inspection." },
  { src: "/media/recent/irw-rocket-check.jpg", alt: "An Endeavour member holding a rocket while reviewing a checklist", caption: "Vehicle checks", detail: "A checklist stays with the hardware through preparation." },
  { src: "/media/recent/irw-vehicle-closeup.jpg", alt: "Close-up of a silver rocket airframe and nose cone", caption: "Airframe detail", detail: "A close look at the launch-day vehicle stack." },
  { src: "/media/recent/irw-rocket-on-rail.jpg", alt: "A tall black and blue rocket mounted vertically on a launch rail", caption: "On the rail", detail: "Vehicle mounted and awaiting the next stage of pad operations." },
  { src: "/media/recent/irw-rocket-portrait.jpg", alt: "An Endeavour member holding a rocket at the launch field", caption: "Built by students", detail: "The people behind the hardware at the IRW field campaign." },
  { src: "/media/recent/splinter-recovery-electronics.jpg", alt: "Project Splinter recovery electronics and wiring during field inspection", caption: "Recovery electronics", detail: "Project Splinter hardware opened for inspection after a recovery test." },
  { src: "/media/recent/splinter-postflight-inspection.jpg", alt: "Close-up of damage on a Project Splinter airframe tube", caption: "Post-flight learning", detail: "Inspection evidence feeds directly into the next design iteration." },
  { src: "/media/history/euroc22-launch.jpg", alt: "Darwin III launching at the European Rocketry Challenge in 2022", caption: "Darwin III launch", detail: "Endeavour’s competition vehicle lifts off at EuRoC 2022.", year: "2021—22" },
  { src: "/media/history/euroc22-launch-wide.jpg", alt: "Wide view of the Darwin III launch at EuRoC 2022", caption: "EuRoC flight", detail: "The 2022 launch seen across the competition range.", year: "2021—22" },
  { src: "/media/history/euroc22-team-unveiling.jpg", alt: "The Endeavour team unveiling Darwin III before EuRoC 2022", caption: "Darwin III unveiled", detail: "The EuRoC team with its completed vehicle before competition.", year: "2021—22" },
  { src: "/media/history/euroc22-payload-award.jpg", alt: "European Rocketry Challenge 2022 payload award", caption: "Payload Award", detail: "Recognition from the European Rocketry Challenge 2022 campaign.", year: "2021—22" },
  { src: "/media/history/mach21-launch-team.jpg", alt: "Three Endeavour members with a rocket at Mach-21", caption: "Mach-21 team", detail: "An early Endeavour vehicle and its launch team in the field.", year: "2020—21" },
  { src: "/media/history/mach21-award.jpg", alt: "Mach-21 first place trophy beside an Endeavour rocket airframe", caption: "Mach-21 first place", detail: "An early competition award from Endeavour’s formative programme.", year: "2020—21" },
  { src: "/media/history/mach21-launch.gif", alt: "Animated sequence of an Endeavour rocket launching at Mach-21", caption: "Mach-21 liftoff", detail: "An animated record of one of Endeavour’s early launches.", year: "2020—21" },
];
