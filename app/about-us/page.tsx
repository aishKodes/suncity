import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingCTA } from "@/components/BookingCTA";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({ title: "About Hotel The Suncity, Bhubaneswar", description: "Discover Hotel The Suncity, a Patrapada hotel for comfortable stays, weddings, celebrations, business gatherings and dining.", path: "/about-us/", image: "/images/latest/arrival-reception.webp" });

export default function AboutPage() {
  return <main id="main-content">
    <PageHero eyebrow="The hotel" title="Warm by nature" italic="Bhubaneswar at heart." description="One Patrapada address, shaped around comfortable stays and the occasions people remember." image="/images/latest/arrival-reception.webp" cta={{ label: "Explore the rooms", href: "/rooms/" }} note="Lifestyle reception image supplied for the new website." />
    <section className="split-story section"><div className="container split-story__grid"><div><p className="kicker"><span />Our story</p><h2>A hotel with room<br /><em>for real life.</em></h2></div><div className="prose-block"><p>Hotel The Suncity is a long-standing hospitality address in Patrapada, Bhubaneswar. Guests come to rest between appointments and city visits; families come together for weddings and milestones; teams gather for meetings and events.</p><p>The hotel’s character is warm and practical: timber-rich interiors, recognisable sun motifs, welcoming shared spaces and a team guests can contact directly.</p></div></div></section>
    <section className="about-manifesto section section--ink"><div className="container about-manifesto__grid"><figure><Image src="/images/latest/buddha-stairwell.webp" alt="Warm interior detail at Hotel The Suncity" fill sizes="(max-width: 760px) 100vw, 48vw" /></figure><div><p className="kicker kicker--light"><span />What guides us</p><h2>Stay with ease.<br />Gather with joy.<br /><em>Leave with a story.</em></h2><p>A good hotel does more than provide a room. It makes arrival simple, gives an occasion the right setting and helps guests feel connected to the city around them.</p></div></div></section>
    <section className="about-pillars section"><div className="container"><div className="section-intro"><p className="kicker"><span />The Suncity way</p><h2>Hospitality in<br /><em>three parts.</em></h2></div><div className="feature-list"><article><span>01</span><h3>Comfort without complication</h3></article><article><span>02</span><h3>Spaces that flex around people</h3></article><article><span>03</span><h3>A genuine Patrapada base</h3></article></div><Link className="text-link" href="/gallery/">See the hotel <ArrowUpRight aria-hidden="true" /></Link></div></section>
    <BookingCTA />
  </main>;
}
