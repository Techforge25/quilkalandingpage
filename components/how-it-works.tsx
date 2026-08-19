import { BookOpen, ImageIcon, Paintbrush, Sparkles } from "lucide-react";
import { SectionHeading } from "./section-heading";

const steps = [
  { icon: BookOpen, title: "Create Your Book", text: "Choose your title, author, page count, and storybook layout.", color: "coral" },
  { icon: Sparkles, title: "Create Your Story", text: "Write your own story, upload one, or let AI create the story for you.", color: "purple" },
  { icon: Paintbrush, title: "Bring It to Life", text: "Generate beautiful illustrations for every page or upload your own.", color: "teal" },
  { icon: ImageIcon, title: "Preview & Export", text: "Review your complete storybook and export it as a polished digital book.", color: "gold" },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section how-section" aria-labelledby="how-title">
      <div className="container">
        <SectionHeading eyebrow="How it works" title={<span id="how-title">From Idea to Storybook <em>in Minutes</em></span>} description="Create a personalized children’s book through a simple, magical workflow." />
        <div className="steps" role="list">
          {steps.map(({ icon: Icon, title, text, color }, index) => (
            <article className="step-card" key={title} role="listitem">
              <span className={`step-number ${color}`}>{index + 1}</span>
              <div className={`step-icon ${color}`}><Icon /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
