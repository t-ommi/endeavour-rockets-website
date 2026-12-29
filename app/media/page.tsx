import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { recentPhotos } from "../site-data";
import { Gallery } from "./Gallery";
import { SocialCarousel } from "./SocialCarousel";

const galleryVideos = [
  { src: "/media/sdr-launch-ground.mp4", poster: "/media/team-launch-day.jpg", alt: "Sounding rocket launch footage" },
  { src: "/media/history/mach22-field-01.mp4", alt: "Mach-22 field footage" },
  { src: "/media/mach26-recovery.mp4", poster: "/media/earth-horizon.jpg", alt: "Mach-26 recovery footage" },
  { src: "/media/history/mach22-field-02.mp4", alt: "Mach-22 launch campaign footage" },
];
const galleryItems = recentPhotos.flatMap((photo,index) => {
  const videoIndex = [3,15,27,39].indexOf(index);
  return videoIndex === -1 ? [{ type: "image" as const, ...photo }] : [{ type: "image" as const, ...photo }, { type: "video" as const, ...galleryVideos[videoIndex] }];
});

export default function MediaPage(){return <main><SiteHeader/><section className="page-hero media-page-hero"><div><p className="eyebrow"><span/> TEST. FLY. LEARN.</p><h1>PROOF IN<br/><em>THE FIRE.</em></h1><p>Launches, recovery trials, engine tests and the people doing the work.</p></div></section><section className="social-wall"><header><p className="section-index">LIVE CHANNELS</p><div><h2>FROM THE<br/>LAUNCHPAD.</h2><p>Recent posts, field footage and stories from Endeavour’s LinkedIn, Instagram and YouTube channels.</p></div></header><SocialCarousel/></section><section className="recent-gallery gallery-only"><header><p className="section-index">VISUAL ARCHIVE / 2019—26</p><div><h2>GALLERY.</h2></div></header><Gallery items={galleryItems}/></section><SiteFooter/></main>}
