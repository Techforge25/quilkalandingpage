import Image from "next/image";
import { ArrowRight, Check, Cloud, Sparkle } from "lucide-react";
import { Logo } from "./logo";

const footerGroups = [
  { title: "Explore", links: [["How It Works", "#how-it-works"], ["Features", "#features"], ["Pricing", "#final-cta"]] },
  { title: "Company", links: [["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"], ["Contact", "mailto:hello@quilkastories.com"]] },
];

export function FinalCta() {
  return (
    <section id="final-cta" className="final-section" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-card">
          <Cloud className="cta-cloud cta-cloud-one" fill="currentColor" aria-hidden="true" />
          <Cloud className="cta-cloud cta-cloud-two" fill="currentColor" aria-hidden="true" />
          <Sparkle className="cta-star cta-star-one" fill="currentColor" aria-hidden="true" />
          <Sparkle className="cta-star cta-star-two" fill="currentColor" aria-hidden="true" />
          <div className="cta-art" aria-hidden="true">
            <Image src="/images/quilka-storybook-hero.png" alt="" fill sizes="(max-width: 768px) 90vw, 42vw" />
          </div>
          <div className="cta-copy">
            <div className="eyebrow">Ready to create magic?</div>
            <h2 id="cta-title">Your Next Story<br /><em>Starts Here.</em></h2>
            <p>Create a magical storybook your child will love to read again and again.</p>
            <a className="button" href="/signup">Create Your Story <ArrowRight size={18} /></a>
            <span className="simple-note"><Check size={16} /> No complicated tools. Just imagination.</span>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand"><Logo inverted /><p>Where little ideas become<br />beautiful stories.</p></div>
          {footerGroups.map(group => (
            <div className="footer-group" key={group.title}>
              <strong>{group.title}</strong>
              {group.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
            </div>
          ))}
          <div className="footer-news"><strong>A little magic in your inbox</strong><p>Stories, tips, and creative inspiration.</p><a href="mailto:hello@quilkastories.com">hello@quilkastories.com</a></div>
        </div>
        <div className="container copyright">© 2026 Quilka Stories. All rights reserved.</div>
      </footer>
    </section>
  );
}
