/**
 * Lightweight analysis of user story / description text (no LLM).
 * Extend with NLP or rules as needed.
 */
export function analyzeStory(text) {
  const t = String(text || '');
  const urls = [...t.matchAll(/https?:\/\/[^\s)<>"']+/gi)].map((m) => m[0]);
  const lower = t.toLowerCase();
  const hints = [];
  if (/saucedemo|swag labs/i.test(t)) hints.push('sauce-demo');
  if (/\blogin\b|sign\s*in/i.test(t)) hints.push('login-flow');
  if (/\bcheckout\b|\bcart\b/i.test(t)) hints.push('commerce-cart');
  return {
    urls,
    hints,
    charCount: t.length,
    analyzedAt: new Date().toISOString(),
  };
}
