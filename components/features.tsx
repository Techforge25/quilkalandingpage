import { BookHeart, BookImage, FileUp, LayoutPanelTop, PenLine, WandSparkles } from "lucide-react";
import { SectionHeading } from "./section-heading";

const features = [
  { icon: WandSparkles, title: "AI Story Creation", text: "Create engaging children's stories from a simple idea.", className: "feature-purple" },
  { icon: BookImage, title: "Beautiful Illustrations", text: "Generate colorful illustrations that bring every page to life.", className: "feature-coral" },
  { icon: PenLine, title: "Your Own Story", text: "Write your own story or upload an existing script.", className: "feature-blue" },
  { icon: LayoutPanelTop, title: "Flexible Page Layouts", text: "Choose from beautiful predefined storybook layouts.", className: "feature-gold" },
  { icon: BookHeart, title: "Book Cover Creation", text: "Generate a beautiful cover based on your complete story.", className: "feature-green" },
  { icon: FileUp, title: "Export Your Book", text: "Preview and export your finished book for reading and sharing.", className: "feature-lavender" },
];

export function Features() {
  return (
    <section id="features" className="section features-section section-purple" aria-labelledby="features-title">
      <div className="container">
        <SectionHeading light eyebrow="Made for every imagination" title={<span id="features-title">Everything You Need to <em>Create a Storybook</em></span>} description="Powerful creative tools, wrapped in a warm and wonderfully simple experience." />
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text, className }, index) => (
            <article className={`feature-card ${className} ${index === 0 ? "feature-card-large" : ""}`} key={title}>
              <div className="feature-icon"><Icon /></div>
              <div><h3>{title}</h3><p>{text}</p></div>
              {index === 0 && <div className="magic-preview" aria-hidden="true"><span>Once upon a time...</span><i /><i /><i /></div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
