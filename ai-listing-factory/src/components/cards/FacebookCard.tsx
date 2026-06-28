// ── SellerFlow AI — Facebook Card ─────────────────────

import type { GenerateResponse, ScoreItem } from "@/types";
import CardShell from "@/components/shared/CardShell";

interface Props {
  output: GenerateResponse;
  score?: ScoreItem;
  onRegenerate: (key: keyof GenerateResponse) => void;
  onOptimize?: () => Promise<string>;
  animateDelay?: number;
}

export default function FacebookCard({ output, score, onRegenerate, onOptimize, animateDelay }: Props) {
  return (
    <CardShell emoji="📢" label="Facebook" tone="Ad copy"
      contentString={output.facebook_ad} score={score}
      onRegenerate={function() { onRegenerate("facebook_ad"); }}
      onOptimize={onOptimize} animateDelay={animateDelay}>
      <p className="whitespace-pre-line break-words overflow-hidden text-sm leading-7 text-zinc-600">{output.facebook_ad}</p>
    </CardShell>
  );
}
