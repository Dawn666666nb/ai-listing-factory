// ── SellerFlow AI — AI Client ─────────────────────────
// Single-purpose module: call the DeepSeek API (OpenAI-compatible).
// Swap the endpoint to switch providers without touching any other file.

/** Raw DeepSeek chat completion call. Returns parsed JSON. */
export async function callDeepSeek(
  prompt: string,
  temperature: number,
  topP?: number,
): Promise<string> {
  var apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) throw new Error("DEEPSEEK_API_KEY not set");

  var body: Record<string, unknown> = {
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: "You are a creative director leading a team of 8 specialized e-commerce copywriters. Each writer has a distinct voice and strategy. You output ONLY valid JSON — never markdown fences, never explanations, never commentary. Your JSON keys are: marketing_brief, amazon_title, shopify_description, tiktok_script, instagram_caption, facebook_ad, email_marketing, seo_title, hashtags, scores, insights.",
      },
      { role: "user", content: prompt },
    ],
    temperature: temperature,
    max_tokens: 4000,
  };
  if (topP !== undefined) body.top_p = topP;

  var res = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + apiKey,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    var errText = await res.text();
    throw new Error("DeepSeek API error " + res.status + ": " + errText.slice(0, 200));
  }

  var data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

/** Strip markdown fences from LLM output and parse JSON */
export function parseJSONResponse(raw: string): Record<string, unknown> {
  var jsonStr = raw
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();
  return JSON.parse(jsonStr);
}
