// Osama AI — Multi-Provider + Trained RAG Conversational Engine (Bilingual AR/EN)
// Trained on all 23 GitHub repositories (11 projects + 11 skill packs), Rust expertise, OSS Work Brief, career & conferences.
// Providers: Cloudflare Worker Proxy (recommended public zero-key), Groq, Google Gemini, OpenRouter, Pollinations Free, & Trained Local RAG.
(function() {
  const OSAMA_PHONE = "201156124827";
  const OSAMA_EMAIL = "ososama7979@gmail.com";
  const GITHUB_PROFILE = "https://github.com/Osama-SysEng";
  const LINKEDIN_URL = "https://www.linkedin.com/in/osama-mohamed-57159a410";
  const FACEBOOK_URL = "https://www.facebook.com/osama.mohamed.95524";
  const INSTAGRAM_URL = "https://www.instagram.com/osama.mohamed.95524";

  // Optional: Deploy worker/osama-ai-proxy.js on Cloudflare Workers and paste your public *.workers.dev URL here
  // so every visitor gets live Groq/Gemini/OpenRouter inference with zero client-side key exposure.
  const DEFAULT_PROXY_URL = "https://osama-ai-proxy.valley-crane.workers.dev/";

  const conversationHistory = [];
  let selectedProvider = localStorage.getItem('osama_ai_provider') || 'auto';
  let providerSecret = localStorage.getItem('osama_ai_secret') || localStorage.getItem('osama_gemini_api_key') || '';
  let proxyUrl = localStorage.getItem('osama_ai_proxy_url') || DEFAULT_PROXY_URL;

  function getActiveLang() {
    return document.documentElement.getAttribute('lang') || 'ar';
  }

  function detectQueryIsArabic(q) {
    return /[\u0600-\u06FF]/.test(q || '');
  }

  function generateDispatchCard(userMsg, useAr) {
    const encoded = encodeURIComponent(userMsg ? userMsg : (useAr ? 'مرحباً مهندس أسامة الشيمي، أرغب في التواصل معك بخصوص مشروع / فرصة عمل.' : 'Hello Eng. Osama El-Shimy, I would like to connect regarding an opportunity.'));
    const waUrl = `https://wa.me/${OSAMA_PHONE}?text=${encoded}`;
    const mailUrl = `mailto:${OSAMA_EMAIL}?subject=${encodeURIComponent(useAr ? 'رسالة عبر منصة أسامة الشيمي' : 'Message via Osama Platform')}&body=${encoded}`;

    if (useAr) {
      return `
        <div class="mt-3 p-3.5 rounded-xl bg-slate-900 border border-cyan-500/50 space-y-2.5">
          <div class="flex items-center gap-2">
            <span class="text-emerald-400 text-lg">⚡</span>
            <span class="font-bold text-cyan-300 text-xs">تواصل مباشرة مع المهندس أسامة الشيمي:</span>
          </div>
          <div class="flex flex-col gap-2">
            <a href="${waUrl}" target="_blank" class="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-md">
              <span>💬</span> مراسلة واتساب فورية (+201156124827)
            </a>
            <a href="${mailUrl}" target="_blank" class="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition shadow-md">
              <span>✉️</span> بريد إلكتروني مباشر (${OSAMA_EMAIL})
            </a>
          </div>
        </div>
      `;
    }
    return `
      <div class="mt-3 p-3.5 rounded-xl bg-slate-900 border border-cyan-500/50 space-y-2.5">
        <div class="flex items-center gap-2">
          <span class="text-emerald-400 text-lg">⚡</span>
          <span class="font-bold text-cyan-300 text-xs">Dispatch directly to Eng. Osama:</span>
        </div>
        <div class="flex flex-col gap-2">
          <a href="${waUrl}" target="_blank" class="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-md">
            <span>💬</span> Instant WhatsApp (+201156124827)
          </a>
          <a href="${mailUrl}" target="_blank" class="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition shadow-md">
            <span>✉️</span> Direct Email (${OSAMA_EMAIL})
          </a>
        </div>
      </div>
    `;
  }

  // Intent detection: keep general writing/answering away from profile context.
  const OPPORTUNITY_RE = /(فرصة\s*عمل|وظيفة|توظيف|تعاون|شراكة|استشاري|مقاول|عرض\s*عمل|أرغب\s*في\s*العمل|أحتاج\s*مساعد|hire|job|opportunit|collaborat|contract|consult|freelance)/i;
  const PROFILE_RE = /(من\s*هو|من\s*أنت|مقدمة|بروفايل|نبذة|من\s*هو\s*المهندس|who\s+is|about\s+osama|tell\s+me\s+about\s+osama|introduce\s+me\s+to\s+osama)/i;
  const CONTEXT_RE = /(مؤتمر|مؤتمرات|nvidia|robotics|fintech|iot|مسيرة|خبرة|جوائز|education|career|award)/i;
  const PROJECT_RE = /(OSS\s*Work|OS_V1|Tabeeby|طبيبي|Al-La'eeb|اللعيب|Al Laeeb|اللعّيب|Mawasilati|مواصلاتي|AI-Smart\s*Engineer|المهندس\s*الذكي|Allamni|علّمني|AI-Smart\s*Monitor|المراقب\s*الذكي|The\s*H\.R|Safety\s*Robot|روبوت\s*الأمان|AI\s*Fleet|ذكاء\s*الأساطيل|Algeria\s*AI\s*Sales|Algeria|shipproof|ship\s*proof|speed-engineer|speed\s*engineer|re-absolute|RE\s*Absolute|الهندسة\s*العكسية|skill\s*pack|حزم\s*المهارات|المشاريع|مشروع)/i;
  const ALL_PROJECTS_RE = /(كل\s*المشاريع|جميع\s*المشاريع|مشاريعك|مشاريعه|all\s*projects|list\s*projects|portfolio|showcase)/i;
  const ALL_SKILLS_RE = /(حزم\s*المهارات|مهارات\s*GitHub|skill\s*packs|skill\s*pack)/i;

  function detectIntent(query) {
    const q = (query || '').toLowerCase();
    if (ALL_PROJECTS_RE.test(q)) return 'all_projects';
    if (ALL_SKILLS_RE.test(q)) return 'all_skills';
    if (OPPORTUNITY_RE.test(q)) return 'opportunity';
    if (PROFILE_RE.test(q) || CONTEXT_RE.test(q)) return 'profile';
    if (PROJECT_RE.test(q)) return 'project';
    return 'general';
  }

  function buildGeneralSystemPrompt(useAr) {
    return `You are "OS_Assistant" (OS_A), a general-purpose AI assistant for Eng. Osama Mohamed Fathy (أسامة الشيمي / Osama EL_Shimy) on his portfolio platform.
You can answer any question and write any draft: explanations, translations, summaries, code, plans, messages, marketing copy, and more. Default to a direct, useful answer in the visitor's language (${useAr ? 'Arabic' : 'English'}).
You may mention that you are the assistant for Eng. Osama, but do not turn a general request into a biography. Do not invent facts, credentials, or projects about him. If the user explicitly asks about him, hiring, collaboration, or a work opportunity, answer from the verified training context when it is provided; otherwise say what is verified and ask one clarifying question.
Keep answers concise and practical. For simple requests, produce a useful answer immediately; ask one short clarifying question only when the answer would otherwise be unusable.`;
  }

  // Build RAG-grounded System Prompt for any external LLM Provider
  function buildRagSystemPrompt(query, useAr, intent = 'profile') {
    const docs = window.retrieveOsamaContext ? window.retrieveOsamaContext(query, intent === 'opportunity' ? 5 : 4, 4) : [];
    if (!docs.length) return buildGeneralSystemPrompt(useAr);
    const contextText = docs.map(d => `[${d.titleEn} | ${d.url}]\n${useAr ? d.ar : d.en}`).join('\n\n');

    const intentInstruction = {
      profile: 'Answer who he is, with his strongest verified proof points, scope, and a natural next step. Do not list every project unless asked.',
      project: 'Answer the specific project or skill pack. Use only the most relevant context, explain what it does and its strongest proof point, and offer a link or simulator when relevant.',
      opportunity: 'This is a hiring/collaboration/opportunity request. Give a confident, specific, evidence-based pitch: who he is, the strongest proof points, what he builds, the most relevant experience, and a clear next step. Include WhatsApp/email next steps.',
      all_projects: 'Use the full project index and do not invent extras. Group or list the projects accurately.',
      all_skills: 'Use the full skill-pack index and do not invent extras.'
    }[intent] || 'Answer using the verified context only.';

    return `You are "OS_Assistant" (OS_A), the intelligent assistant for Eng. Osama Mohamed Fathy (أسامة الشيمي / Osama EL_Shimy) on his portfolio platform.
You are a general-purpose AI assistant: you can answer any question and write any draft. Your authoritative persona is the intelligent assistant for Osama; use the verified context below for facts about him, his 23 GitHub repositories, 11 projects, 11 skill packs, career, awards, conferences, and marketing.
Help every visitor accurately, warmly, and concisely in the visitor's language (${useAr ? 'Arabic' : 'English'}).
Intent: ${intent}. ${intentInstruction}
Do not invent credentials, results, or claims; if something is not in the verified context, say what is verified and ask one clarifying question.
Always rely ONLY on the verified training context for facts about Osama (derived from his 23 GitHub repositories, OSS Work Brief, Rust expertise, career, and conferences). Include relevant GitHub links when helpful, and encourage visitors who want to collaborate or hire Osama to use WhatsApp (+20 115 612 4827) or Email (${OSAMA_EMAIL}).

=== VERIFIED TRAINING CONTEXT (RAG) ===
${contextText}`;
  }

  // Provider 1: Cloudflare Worker Proxy (zero key exposure on frontend)
  async function callWorkerProxy(query, systemPrompt) {
    const url = (proxyUrl || (providerSecret && providerSecret.startsWith('http') ? providerSecret : '')).trim();
    if (!url) return null;

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemPrompt,
        messages: [...conversationHistory.slice(-6), { role: 'user', content: query }]
      }),
      signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined
    });
    if (!res.ok) return null;
    const data = await res.json();
    const usesRag = systemPrompt.includes('=== VERIFIED TRAINING CONTEXT');
    return data && data.reply ? { text: data.reply, source: `☁️ Worker (${data.provider || 'LLM'})${usesRag ? ' + RAG' : ''}` } : null;
  }

  // Provider 2: Groq (Llama 3.3 70B Versatile)
  async function callGroq(query, systemPrompt) {
    if (!providerSecret || !providerSecret.startsWith('gsk_')) return null;
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${providerSecret}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'system', content: systemPrompt }, ...conversationHistory.slice(-6), { role: 'user', content: query }],
        temperature: 0.4,
        max_tokens: 800
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    return text ? { text, source: '⚡ Groq Llama 3.3 + RAG' } : null;
  }

  // Provider 3: Google Gemini (3.5 Flash Lite)
  async function callGemini(query, systemPrompt) {
    if (!providerSecret) return null;
    const contents = [
      ...conversationHistory.slice(-6).map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
      { role: 'user', parts: [{ text: query }] }
    ];
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(providerSecret)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text ? { text, source: '✨ Gemini 3.5 Flash Lite + RAG' } : null;
  }

  // Provider 4: OpenRouter Free Llama 3.3 70B
  async function callOpenRouter(query, systemPrompt) {
    if (!providerSecret || !providerSecret.startsWith('sk-or-')) return null;
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${providerSecret}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.3-70b-instruct:free',
        messages: [{ role: 'system', content: systemPrompt }, ...conversationHistory.slice(-6), { role: 'user', content: query }]
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    return text ? { text, source: '🔀 OpenRouter + RAG' } : null;
  }

  // Provider 5: Pollinations Free Zero-Key GET endpoint (best-effort with fast timeout)
  async function callPollinations(query, systemPrompt) {
    const compactSys = systemPrompt.slice(0, 1400);
    const url = `https://text.pollinations.ai/${encodeURIComponent(query)}?system=${encodeURIComponent(compactSys)}`;
    const res = await fetch(url, {
      method: 'GET',
      signal: AbortSignal.timeout ? AbortSignal.timeout(9000) : undefined
    });
    if (!res.ok) return null;
    const text = (await res.text() || '').trim();
    if (!text || text.includes('Free limit reached') || text.startsWith('{')) return null;
    return { text, source: '🌐 Pollinations AI + RAG' };
  }

  // Provider 6 (Always Available): Trained In-Browser RAG Synthesizer over all 20 repos
  // General-purpose fallback: any question or any writing task, with the OS_A persona
  function composeGeneralResponse(query, useAr) {
    if (useAr) {
      return `أهلاً، أنا OS_A المساعد الذكي للمهندس أسامة الشيمي. أستطيع مساعدتك في أي سؤال أو كتابة: شرح، ترجمة، تلخيص، برمجة، تخطيط، رسائل، محتوى تسويقي، وأكثر. عندما يكون السؤال عن أسامة أو فرصة عمل/تعاون، سأجيب بأدلة مختصرة من ملفه المدرب وأقترح الخطوة التالية. ما الذي تحتاجه؟`;
    }
    return `Hello, I am OS_A, the intelligent assistant for Eng. Osama El-Shimy. I can help with any question or writing task: explanations, translations, summaries, code, plans, messages, marketing copy, and more. When the question is about Osama or a work/collaboration opportunity, I answer with brief evidence from his trained profile and suggest the next step. What do you need?`;
  }

  function composeTrainedRagResponse(query, useAr, intent = 'profile') {
    if (intent === 'general') {
      return { text: composeGeneralResponse(query, useAr), source: useAr ? '🧠 OS_A مساعد عام' : '🧠 OS_A general assistant' };
    }
    if (intent === 'all_skills') {
      const packs = [
        ['ai-core-skill', 'ذكاء الاصطناعي والوكلاء'], ['backend-data-skill', 'الخلفية والبيانات'],
        ['devops-infra-skill', 'السحابة والشبكات'], ['security-quality-skill', 'الأمن والجودة'],
        ['fullstack-skill', 'الواجهات وERP'], ['iot-media-skill', 'الروبوتات وIoT والـ 3D'],
        ['methodology-skill', 'المنهجيات والهندسة العكسية'], ['operations-skill', 'العمليات وتعدد اللغات'],
        ['shipproof-skill', 'ShipProof — الإنهاء والإثبات'], ['speed-engineer-skill', 'Speed Engineer — الأداء'],
        ['re-absolute', 'RE Absolute — الهندسة العكسية']
      ];
      const list = packs.map(([id, label], i) => `${i + 1}. **${label}** — [${id}](https://github.com/Osama-SysEng/${id})`).join('\n');
      return {
        text: useAr
          ? `🛠️ **حزم المهارات الـ 11 المدربة على GitHub:**\n\n${list}\n\nاسألني عن تفاصيل أي حزمة باسمها!`
          : `🛠️ **All 11 GitHub Skill Packs:**\n\n${list}\n\nAsk me for the details of any pack by name!`,
        source: useAr ? '🧠 فهرس حزم المهارات' : '🧠 Skill-pack index'
      };
    }
    const q = query.toLowerCase();
    const matchesAny = (words) => words.some(w => q.includes(w));
    const hits = window.retrieveOsamaContext ? window.retrieveOsamaContext(query, 3) : [];
    const blocks = [];
    if (hits.length === 0) {
      return { text: composeGeneralResponse(query, useAr), source: useAr ? '🧠 OS_A مساعد عام' : '🧠 OS_A general assistant' };
    }

    // Direct modal simulator triggers when visitor asks about flagship interactive projects
    const simButtons = {
      tabeeby: useAr ? `<button onclick="openProjectModal('tabeeby')" class="mt-2 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs">🧪 تشغيل محاكي طبيبي</button>` : `<button onclick="openProjectModal('tabeeby')" class="mt-2 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs">🧪 Launch Tabeeby Simulator</button>`,
      al_laeeb: useAr ? `<button onclick="openProjectModal('laeeb')" class="mt-2 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs">🧪 تجربة محاكي اللعيب</button>` : `<button onclick="openProjectModal('laeeb')" class="mt-2 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs">🧪 Launch Al-La'eeb Simulator</button>`,
      mawasilati: useAr ? `<button onclick="openProjectModal('mawasilati')" class="mt-2 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs">🧪 تشغيل محاكي مواصلاتي</button>` : `<button onclick="openProjectModal('mawasilati')" class="mt-2 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs">🧪 Launch Mawasilati Simulator</button>`,
      oss_work: useAr ? `<button onclick="openProjectModal('oss')" class="mt-2 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs">⚡ فتح محاكي OSS Work</button>` : `<button onclick="openProjectModal('oss')" class="mt-2 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs">⚡ Open OSS Work Simulator</button>`
    };

    if (matchesAny(['كل المشاريع', 'جميع المشاريع', 'مشاريعك', 'مشاريعه', 'all projects', 'list projects', 'portfolio']) && hits.length > 0 && !matchesAny(['طبيبي', 'لعيب', 'مواصلاتي', 'oss', 'tabeeby', 'laeeb', 'mawasilati', 'hr', 'fleet', 'algeria', 'safety', 'allamni', 'monitor', 'engineer'])) {
      const projList = (window.OSAMA_KNOWLEDGE_BASE || [])
        .filter(d => d.category === 'project')
        .map((d, idx) => `${idx + 1}. **${useAr ? d.titleAr : d.titleEn}** — [GitHub](${d.url})`)
        .join('\n');
      blocks.push(useAr
        ? `⚡ **جميع مشاريع المهندس أسامة الشيمي المدرب عليها المساعد (11 مشروعاً على GitHub):**\n\n${projList}\n\nاسألني عن تفاصيل أو معمارية أي مشروع بالاسم!`
        : `⚡ **All 11 GitHub Projects Trained in OS_A:**\n\n${projList}\n\nAsk me for the architecture or details of any specific project!`);
    } else {
      for (const doc of hits) {
        const title = useAr ? doc.titleAr : doc.titleEn;
        const body = useAr ? doc.ar : doc.en;
        const link = doc.url ? `\n🔗 [${useAr ? 'المستودع / القسم' : 'Repo / Section'}](${doc.url})` : '';
        const sim = simButtons[doc.id] ? `\n${simButtons[doc.id]}` : '';
        blocks.push(`**${title}**\n${body}${link}${sim}`);
      }
    }

    const wantsContact = matchesAny(['رسال', 'تواصل', 'واتس', 'ايميل', 'بريد', 'هاتف', 'رقم', 'توظيف', 'استشار', 'contact', 'whatsapp', 'hire', 'email', 'call', 'reach', 'social', 'facebook', 'linkedin', 'instagram']);
    let replyText = blocks.join('\n\n---\n\n');
    if (wantsContact || blocks.length === 0) {
      if (wantsContact) {
        replyText += (replyText ? '\n\n' : '') +
          (useAr
            ? `🌐 **روابط أسامة الرسمية:** [GitHub](${GITHUB_PROFILE}) · [LinkedIn](${LINKEDIN_URL}) · [Facebook](${FACEBOOK_URL}) · [Instagram](${INSTAGRAM_URL})`
            : `🌐 **Official Links:** [GitHub](${GITHUB_PROFILE}) · [LinkedIn](${LINKEDIN_URL}) · [Facebook](${FACEBOOK_URL}) · [Instagram](${INSTAGRAM_URL})`) +
          generateDispatchCard(query, useAr);
      } else {
        replyText += generateDispatchCard(query, useAr);
      }
    }

    return { text: replyText, source: useAr ? '🧠 قاعدة معرفة أسامة المدربة (RAG)' : '🧠 Trained Osama RAG Engine' };
  }

  // Multi-Provider Orchestrator
  async function generateAssistantReply(query) {
    const useAr = detectQueryIsArabic(query) || (!/[a-z]{3,}/.test(query) && getActiveLang() === 'ar');
    const intent = detectIntent(query);
    const systemPrompt = intent === 'general' ? buildGeneralSystemPrompt(useAr) : buildRagSystemPrompt(query, useAr, intent);
    const wantsContactCard = intent === 'opportunity' || /رسال|تواصل|واتس|ايميل|بريد|contact|whatsapp|hire|email/i.test(query);

    const tryProviders = async (list) => {
      for (const fn of list) {
        try {
          const res = await fn(query, systemPrompt);
          if (res && res.text) {
            if (intent === 'opportunity' || (wantsContactCard && !res.text.includes('wa.me/'))) {
              res.text += '\n' + generateDispatchCard(query, useAr);
            }
            return res;
          }
        } catch (e) {
          // Fall through cleanly to next provider
        }
      }
      return null;
    };

    let result = null;
    if (intent === 'all_projects' || intent === 'all_skills') {
      result = composeTrainedRagResponse(query, useAr, intent);
    } else if (selectedProvider === 'proxy') result = await tryProviders([callWorkerProxy]);
    else if (selectedProvider === 'groq') result = await tryProviders([callGroq]);
    else if (selectedProvider === 'gemini') result = await tryProviders([callGemini]);
    else if (selectedProvider === 'openrouter') result = await tryProviders([callOpenRouter]);
    else if (selectedProvider === 'pollinations') result = await tryProviders([callPollinations]);
    else if (selectedProvider === 'auto') {
      result = await tryProviders([callWorkerProxy, callGroq, callGemini, callOpenRouter, callPollinations]);
    }

    if (!result) {
      result = composeTrainedRagResponse(query, useAr, intent);
    }

    conversationHistory.push({ role: 'user', content: query });
    conversationHistory.push({ role: 'assistant', content: result.text });
    if (conversationHistory.length > 12) conversationHistory.splice(0, 2);

    return result;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const bubbleBtn = document.getElementById('ai-bubble-btn');
    const navAssistantBtn = document.getElementById('nav-assistant-btn');
    const chatWindow = document.getElementById('ai-chat-window');
    const closeBtn = document.getElementById('ai-close-btn');
    const sendBtn = document.getElementById('ai-send-btn');
    const chatInput = document.getElementById('ai-chat-input');
    const messagesContainer = document.getElementById('ai-messages');
    const chipsContainer = document.getElementById('ai-chips-container');

    const settingsBtn = document.getElementById('ai-settings-btn');
    const settingsPanel = document.getElementById('ai-settings-panel');
    const providerSelect = document.getElementById('ai-provider-select');
    const secretInput = document.getElementById('ai-provider-secret');
    const saveProviderBtn = document.getElementById('ai-save-provider-btn');
    const settingsMsg = document.getElementById('ai-settings-msg');

    if (!chatWindow) return;

    function toggleChat(forceOpen) {
      if (forceOpen === true) chatWindow.classList.remove('hidden');
      else if (forceOpen === false) chatWindow.classList.add('hidden');
      else chatWindow.classList.toggle('hidden');

      if (!chatWindow.classList.contains('hidden') && chatInput) {
        setTimeout(() => chatInput.focus(), 250);
      }
    }

    if (bubbleBtn) bubbleBtn.addEventListener('click', () => toggleChat());
    if (navAssistantBtn) navAssistantBtn.addEventListener('click', () => toggleChat(true));
    if (closeBtn) closeBtn.addEventListener('click', () => toggleChat(false));

    if (settingsBtn && settingsPanel) {
      if (providerSelect) providerSelect.value = selectedProvider;
      if (secretInput) secretInput.value = proxyUrl || providerSecret;

      settingsBtn.addEventListener('click', () => {
        settingsPanel.classList.toggle('hidden');
      });
    }

    if (saveProviderBtn && providerSelect && secretInput) {
      saveProviderBtn.addEventListener('click', () => {
        selectedProvider = providerSelect.value;
        const val = secretInput.value.trim();
        localStorage.setItem('osama_ai_provider', selectedProvider);
        if (val.startsWith('http://') || val.startsWith('https://')) {
          proxyUrl = val;
          localStorage.setItem('osama_ai_proxy_url', val);
        } else {
          providerSecret = val;
          localStorage.setItem('osama_ai_secret', val);
          if (selectedProvider !== 'proxy') {
            proxyUrl = DEFAULT_PROXY_URL;
            localStorage.removeItem('osama_ai_proxy_url');
          }
        }
        if (settingsMsg) {
          settingsMsg.textContent = getActiveLang() === 'ar' ? '✓ تم الحفظ بنجاح' : '✓ Saved';
          setTimeout(() => { settingsMsg.textContent = ''; }, 2500);
        }
      });
    }

    window.renderAssistantChips = function() {
      if (!chipsContainer) return;
      const lang = getActiveLang();
      const chips = lang === 'ar' ? [
        { label: "🏭 OSS Work", query: "اشرح لي معمارية مشروع OSS Work ومراحل P0-P12" },
        { label: "🦀 لغة راست Rust", query: "أخبرني عن عمل أسامة كمهندس ومطور في لغة راست Rust" },
        { label: "⚡ كل المشاريع الـ 11", query: "اعرض لي كل المشاريع الـ 11 لأسامة الشيمي" },
        { label: "🛠️ مهارات GitHub الـ 11", query: "ما هي حزم المهارات الـ 11 التي أضافها على GitHub؟" },
        { label: "🧠 من هو أسامة؟", query: "من هو المهندس أسامة الشيمي وما أبرز إنجازاته؟" },
        { label: "💼 فرصة عمل/تعاون", query: "أريد فرصة عمل أو تعاون مع أسامة؛ صفح لي وقنوات التواصل" },
        { label: "🩺 طبيبي & اللعيب", query: "كيف يعمل مشروعا طبيبي واللعيب؟" },
        { label: "📸 المؤتمرات", query: "أخبرني عن مؤتمرات الروبوتات والمال وIoT وNVIDIA" },
        { label: "💬 واتساب أسامة", query: "أريد إرسال رسالة مباشرة لأسامة عبر واتساب" }
      ] : [
        { label: "🏭 OSS Work", query: "Explain OSS Work AI Software Factory and P0-P12" },
        { label: "🦀 Rust Engineering", query: "Tell me about Osama as a Rust Language Engineer" },
        { label: "⚡ All 11 Projects", query: "List all 11 projects built by Osama El-Shimy" },
        { label: "🛠️ 11 Skill Packs", query: "What are the 11 GitHub skill packs he added?" },
        { label: "🧠 Who is Osama?", query: "Who is Eng. Osama El-Shimy and what are his strongest achievements?" },
        { label: "💼 Work / Collaboration", query: "I have a work or collaboration opportunity; introduce me to Osama and how to reach him" },
        { label: "🩺 Tabeeby & Al-La'eeb", query: "How do Tabeeby and Al-La'eeb work?" },
        { label: "📸 Conferences", query: "Tell me about his Robotics, FinTech, IoT, and NVIDIA conferences" },
        { label: "💬 WhatsApp", query: "I want to send a WhatsApp message to Eng. Osama" }
      ];

      chipsContainer.innerHTML = '';
      chips.forEach(c => {
        const btn = document.createElement('button');
        btn.className = "px-3 py-1 rounded-full bg-slate-800 text-cyan-300 border border-cyan-800 hover:bg-cyan-900/60 transition text-[11px] whitespace-nowrap shadow-sm font-medium";
        btn.textContent = c.label;
        btn.addEventListener('click', () => {
          chatInput.value = c.query;
          handleSend();
        });
        chipsContainer.appendChild(btn);
      });
    };

    window.renderAssistantChips();

    function formatRichText(text) {
      return text
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+|#[a-zA-Z0-9_-]+)\)/g, '<a href="$2" target="_blank" class="text-cyan-400 underline hover:text-cyan-300">$1</a>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-slate-900 text-amber-300 font-mono text-[11px]">$1</code>')
        .replace(/\n/g, '<br>');
    }

    function streamResponse(result, bubbleEl) {
      const fullText = result.text;
      const badgeHtml = `<div class="mt-2 pt-1.5 border-t border-slate-700/60 text-[10px] text-slate-400 font-mono">${result.source}</div>`;
      const hasHtml = /<(a|button|div)\b/i.test(fullText);

      if (hasHtml) {
        bubbleEl.innerHTML = formatRichText(fullText) + badgeHtml;
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        return;
      }

      let i = 0;
      bubbleEl.textContent = '';
      const step = fullText.length > 350 ? 5 : 3;
      const interval = setInterval(() => {
        bubbleEl.textContent += fullText.slice(i, i + step);
        i += step;
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        if (i >= fullText.length) {
          clearInterval(interval);
          bubbleEl.innerHTML = formatRichText(bubbleEl.textContent) + badgeHtml;
          messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
      }, 15);
    }

    async function handleSend() {
      const query = chatInput.value.trim();
      if (!query) return;

      const userMsgDiv = document.createElement('div');
      userMsgDiv.className = "flex justify-end";
      const userBubble = document.createElement('div');
      userBubble.className = "bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-2xl rounded-br-none px-4 py-2.5 max-w-[85%] text-xs shadow-md leading-relaxed";
      userBubble.textContent = query;
      userMsgDiv.appendChild(userBubble);
      messagesContainer.appendChild(userMsgDiv);
      chatInput.value = '';
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      const typingDiv = document.createElement('div');
      typingDiv.className = "flex justify-start typing-indicator";
      typingDiv.innerHTML = `
        <div class="bg-slate-800 text-slate-400 border border-slate-700 rounded-2xl rounded-bl-none px-4 py-2 text-xs flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></span>
          <span class="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style="animation-delay: 0.15s"></span>
          <span class="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style="animation-delay: 0.3s"></span>
          <span class="text-[11px] text-cyan-300 mr-1">OS_A يبحث في المشاريع...</span>
        </div>
      `;
      messagesContainer.appendChild(typingDiv);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      const result = await generateAssistantReply(query);
      typingDiv.remove();

      const botMsgDiv = document.createElement('div');
      botMsgDiv.className = "flex justify-start";
      const bubble = document.createElement('div');
      bubble.className = "bg-slate-800 text-slate-100 border border-slate-700 rounded-2xl rounded-bl-none px-4 py-2.5 max-w-[90%] text-xs shadow-md leading-relaxed";
      botMsgDiv.appendChild(bubble);
      messagesContainer.appendChild(botMsgDiv);

      streamResponse(result, bubble);
    }

    if (sendBtn) sendBtn.addEventListener('click', handleSend);
    if (chatInput) {
      chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSend();
      });
    }
  });
})();
