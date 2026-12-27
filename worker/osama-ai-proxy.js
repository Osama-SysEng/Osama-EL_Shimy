/**
 * Osama AI — Serverless Multi-Provider Proxy for Cloudflare Workers (Free Tier: 100,000 req/day)
 * Deploy once on Cloudflare Workers and set ANY ONE secret (GROQ_API_KEY, GEMINI_API_KEY, or OPENROUTER_API_KEY):
 *   wrangler secret put GROQ_API_KEY
 *   wrangler secret put GEMINI_API_KEY
 * Then paste your *.workers.dev URL into Osama AI Settings (or DEFAULT_PROXY_URL in js/assistant.js)
 * so EVERY visitor on your public GitHub Pages site gets real live LLM inference without exposing any key!
 */
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    try {
      const { messages, systemPrompt } = await request.json();
      if (!Array.isArray(messages) || messages.length === 0) {
        return new Response(JSON.stringify({ error: "Missing messages" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }

      // 1. Try Groq (Llama 3.3 70B) if configured
      if (env.GROQ_API_KEY) {
        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${env.GROQ_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "system", content: systemPrompt }, ...messages],
            temperature: 0.4,
            max_tokens: 900
          })
        });
        if (res.ok) {
          const data = await res.json();
          const reply = data?.choices?.[0]?.message?.content;
          if (reply) {
            return new Response(JSON.stringify({ reply, provider: "groq" }), {
              headers: { ...corsHeaders, "Content-Type": "application/json" }
            });
          }
        }
      }

      // 2. Try Google Gemini (3.5 Flash Lite) if configured
      if (env.GEMINI_API_KEY) {
        const contents = messages.map(m => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }]
        }));
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${env.GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents
            })
          }
        );
        if (res.ok) {
          const data = await res.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            return new Response(JSON.stringify({ reply, provider: "gemini" }), {
              headers: { ...corsHeaders, "Content-Type": "application/json" }
            });
          }
        }
      }

      // 3. Try OpenRouter Free Model if configured
      if (env.OPENROUTER_API_KEY) {
        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${env.OPENROUTER_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: "meta-llama/llama-3.3-70b-instruct:free",
            messages: [{ role: "system", content: systemPrompt }, ...messages]
          })
        });
        if (res.ok) {
          const data = await res.json();
          const reply = data?.choices?.[0]?.message?.content;
          if (reply) {
            return new Response(JSON.stringify({ reply, provider: "openrouter" }), {
              headers: { ...corsHeaders, "Content-Type": "application/json" }
            });
          }
        }
      }

      return new Response(JSON.stringify({ error: "No upstream provider key configured on Worker" }), {
        status: 503,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: String(err) }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }
  }
};
