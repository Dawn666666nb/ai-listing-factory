// ── SellerFlow AI — Shopify Card ──────────────────────

import type { GenerateResponse, ScoreItem } from "@/types";
import CardShell from "@/components/shared/CardShell";

interface Props {
  output: GenerateResponse;
  score?: ScoreItem;
  onRegenerate: (key: keyof GenerateResponse) => void;
  onOptimize?: () => Promise<string>;
  animateDelay?: number;
}

export default function ShopifyCard({ output, score, onRegenerate, onOptimize, animateDelay }: Props) {
  return (
    <CardShell emoji="🛒" label="Shopify" tone="Brand story"
      contentString={output.shopify_description} score={score}
      onRegenerate={function() { onRegenerate("shopify_description"); }}
      onOptimize={onOptimize} animateDelay={animateDelay}>
      <p className="whitespace-pre-line break-words overflow-hidden text-sm leading-7 text-zinc-600">{output.shopify_description}</p>
    </CardShell>
  );
}
