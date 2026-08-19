import Image from "next/image";
import { ArrowRight, BookOpen, Play, Sparkles as SparklesIcon } from "lucide-react";
import { Navbar } from "./navbar";
import { Sparkles } from "./decorations";

export function Hero() {
  return (
    <section id="top" className="hero section-purple" aria-labelledby="hero-title">
      <Navbar />
      <div className="hero-cloud hero-cloud-left" aria-hidden="true" />
      <div className="hero-cloud hero-cloud-right" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <div className="eyebrow eyebrow-light"><SparklesIcon size={15} /> Made for little dreamers</div>
          <h1 id="hero-title">Create Magical Stories.<br /><span>Bring Them to Life.</span></h1>
          <p>Turn your ideas into personalized children&apos;s storybooks with beautiful AI-generated stories and illustrations.</p>
          <div className="hero-buttons">
            <a className="button button-gold" href="/signup">Create Your Story <ArrowRight size={18} /></a>
            <a className="button button-ghost-light" href="#how-it-works"><Play size={17} fill="currentColor" /> See How It Works</a>
          </div>
          <div className="trust-note"><span className="avatar-stack"><i>🧒</i><i>👧</i><i>👦</i></span><span>Loved by creative families &amp; classrooms</span></div>
        </div>

        <div className="hero-visual" aria-label="A magical personalized storybook preview">
          <Sparkles className="hero-sparkles" />
          <div className="book-scene">
            <div className="book-page book-page-left" />
            <div className="book-page book-page-right" />
            <div className="illustration-frame">
              <Image src="/images/quilka-storybook-hero.png" alt="Two children discovering a glowing magical storybook with friendly creatures" fill priority sizes="(max-width: 768px) 92vw, 48vw" />
            </div>
            <div className="book-spine" />
          </div>
          <div className="floating-card floating-card-top"><span className="mini-icon"><SparklesIcon /></span><div><small>Created with a spark</small><strong>Your story is ready!</strong></div></div>
          <div className="floating-card floating-card-bottom"><BookOpen /><div><small>Personalized story</small><strong>12 magical pages</strong></div></div>
        </div>
      </div>
    </section>
  );
}
