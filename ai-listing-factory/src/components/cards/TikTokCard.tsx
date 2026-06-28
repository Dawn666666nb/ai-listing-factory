// ── SellerFlow AI — TikTok Card ───────────────────────

import type { GenerateResponse, ScoreItem } from "@/types";
import CardShell from "@/components/shared/CardShell";

interface Props {
  output: GenerateResponse;
  score?: ScoreItem;
  onRegenerate: (key: keyof GenerateResponse) => void;
  onOptimize?: () => Promise<string>;
  animateDelay?: number;
}

export default function TikTokCard({ output, score, onRegenerate, onOptimize, animateDelay }: Props) {
  return (
    <CardShell emoji="🎬" label="TikTok" tone="Video script"
      contentString={output.tiktok_script} score={score}
      onRegenerate={function() { onRegenerate("tiktok_script"); }}
      onOptimize={onOptimize} animateDelay={animateDelay}>
      <p className="whitespace-pre-line break-words overflow-hidden text-sm leading-7 text-zinc-600">{output.tiktok_script}</p>
    </CardShell>
  );
}
