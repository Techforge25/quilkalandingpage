import { Sparkle, Star } from "lucide-react";

export function Sparkles({ className = "" }: { className?: string }) {
  return (
    <div className={`sparkles ${className}`} aria-hidden="true">
      <Star className="spark spark-one" fill="currentColor" />
      <Sparkle className="spark spark-two" fill="currentColor" />
      <Star className="spark spark-three" fill="currentColor" />
    </div>
  );
}
