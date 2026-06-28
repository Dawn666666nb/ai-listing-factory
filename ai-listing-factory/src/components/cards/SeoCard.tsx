// ── SellerFlow AI — SEO Card ──────────────────────────

import type { GenerateResponse, ScoreItem } from "@/types";
import CardShell from "@/components/shared/CardShell";

interface Props {
  output: GenerateResponse;
  score?: ScoreItem;
  onRegenerate: (key: keyof GenerateResponse) => void;
  onOptimize?: () => Promise<string>;
  animateDelay?: number;
}

export default function SeoCard({ output, score, onRegenerate, onOptimize, animateDelay }: Props) {
  return (
    <CardShell emoji="🔍" label="SEO" tone="Meta title"
      contentString={output.seo_title} score={score}
      onRegenerate={function() { onRegenerate("seo_title"); }}
      onOptimize={onOptimize} animateDelay={animateDelay}>
      <p className="text-sm font-medium leading-6 text-zinc-800 break-words overflow-hidden">{output.seo_title}</p>
    </CardShell>
  );
}
