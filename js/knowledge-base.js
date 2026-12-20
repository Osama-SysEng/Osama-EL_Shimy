// Trained Knowledge Corpus & Bilingual Arabic/English RAG Retriever for Osama AI
// Grounded directly on all 20 GitHub repositories, OSS Work Brief, Rust expertise, career, and conferences.
window.OSAMA_KNOWLEDGE_BASE = [
  {
    id: "identity",
    category: "identity",
    tags: ["أسامة", "اسامة", "الشيمي", "فتحي", "من هو", "تعريف", "osama", "shimy", "who is", "profile", "about", "موقع", "مصر", "القاهرة"],
    titleAr: "الهوية والملف الشخصي للمهندس أسامة الشيمي",
    titleEn: "Identity & Profile of Eng. Osama El-Shimy",
    url: "https://osama-syseng.github.io/Osama-EL_Shimy/",
    ar: "المهندس أسامة محمد فتحي (أسامة الشيمي / Osama EL_Shimy) هو مهندس نظم تكنولوجيا المعلومات، ومهندس ومطور في لغة راست (Rust) نفسها، ومعماري أتمتة ذكية وذكاء اصطناعي من القاهرة، مصر، بخبرة عملية تتجاوز 5 سنوات منذ 2019. يشغل حالياً منصب مسؤول إدارة أنظمة IT بشركة طبالي (Tabali Company) منذ يناير 2026، ومطور 20 مستودعاً مفتوح المصدر على GitHub (8 حزم مهارات هندسية و12 مشروعاً تقنياً). حقق الفوز المحلي في تحدي ناسا NASA Space Apps 2025 من بين 551 حدثاً عالمياً، وعرض 3 من ابتكاراته شخصياً أمام وزراء الصحة والشباب والرياضة والنقل في مصر.",
    en: "Eng. Osama Mohamed Fathy (Osama El-Shimy / Osama EL_Shimy) is an IT Systems Engineer, Rust Language Engineer & Developer, and AI & Intelligent Automation Architect based in Cairo, Egypt with 5+ years of experience since 2019. Currently IT System Administrator at Tabali Company (since Jan 2026), author of 20 public GitHub repositories (8 engineering skill packs + 12 projects), NASA Space Apps Challenge 2025 Local Winner (among 551 global events), and presenter of 3 AI systems directly to Egyptian Cabinet Ministers (Health, Youth & Sports, Transport)."
  },
  {
    id: "rust",
    category: "rust",
    tags: ["راست", "رست", "rust", "cargo", "tokio", "tauri", "ffi", "pyo3", "ownership", "memory", "systems", "مترجم", "compiler", "لغة البرمجة"],
    titleAr: "هندسة وتطوير لغة راست (Rust Language Engineering)",
    titleEn: "Rust Language & Core Systems Engineering",
    url: "https://github.com/Osama-SysEng/OSS_Work",
    ar: "أسامة الشيمي مهندس ومطور في لغة راست (Rust) نفسها وتطبيقاتها في النظم عالية الأداء: يتقن إدارة الذاكرة الآمنة بدون جامع قمامة (Ownership, Lifetimes & Zero-Cost Abstractions)، وبناء الخدمات المتزامنة عبر Tokio وAsync Rust، وتطوير أدوات سطر الأوامر والمترجمات وCargo Tooling، وربط Rust عالي السرعة مع Python وC# عبر FFI وPyO3، وبناء وكيل سطح المكتب الخفيف لمصنع البرمجيات OSS Work بلغة Rust وTauri (مثبّت ≤ 30 ميجابايت واستهلاك ~200 ميجابايت RAM بدون Docker).",
    en: "Osama El-Shimy is a Rust Language Engineer & Core Systems Developer skilled in Ownership, Lifetimes, Zero-Cost Abstractions, high-concurrency Async Rust with Tokio, CLI/compiler tooling with Cargo, high-speed FFI/PyO3 bindings bridging Rust with Python/C#, and building the lightweight Rust/Tauri desktop shell for OSS Work (≤30 MB installer, ~200 MB idle RAM, zero Docker)."
  },
  {
    id: "oss_work",
    category: "project",
    tags: ["oss", "oss work", "oss_work", "os_v1", "ناسا", "nasa", "مصنع البرمجيات", "software factory", "platform conductor", "cloudflare", "tauri", "p0-p12", "gate a", "gate b", "consent center", "vault", "github actions"],
    titleAr: "OSS Work — مصنع البرمجيات بالذكاء الاصطناعي (AI Software Factory)",
    titleEn: "OSS Work — AI Software Factory",
    url: "https://github.com/Osama-SysEng/OSS_Work",
    ar: "مشروع OSS Work (مستودع OSS_Work) هو مصنع برمجيات متكامل بالذكاء الاصطناعي يعمل خلف نافذة محادثة واحدة. يتكون من وكيل محلي خفيف مبني بـ Rust/Tauri متصل بنواة سحابية مجانية على Cloudflare Workers/Durable Objects تدير شركة برمجيات كاملة من الوكلاء (CEO وCTO وArchitect وفرق ثلاثية لكل تخصص) عبر خط أنابيب من 13 مرحلة (P0–P12). يقيّم وكيل CEO اكتمال الفكرة (0–100)، ويجمد Architect العقود، ويعتمد على مبدأ تسجيل الدخول مرة واحدة لكل منصة عبر مسارات تنفيذ متدرجة: API أولاً (NVIDIA NIM، Groq، Cloudflare Workers AI، OpenCode Zen، Gemini، OpenRouter)، ثم جلسة متصفح محلي عبر CDP بموافقة المستخدم، ثم التسليم اليدوي عند الكابتشا أو الشروط. يضم خزنة أسرار مشفرة بمفاتيح الأجهزة وأذونات زمنية (12–72 ساعة)، ومشغلات GitHub Actions المعزولة، وبوابات الأدلة (Evidence Gates)، و3 أبواب بشرية فقط (Gate A، Gate B، وConsent Center)، وحقق 293/293 اختباراً ناجحاً و0 ثغرات أمنية عبر 192 ملفاً.",
    en: "OSS Work (github.com/Osama-SysEng/OSS_Work) is an end-to-end AI Software Factory behind a single chat window: a lightweight Rust/Tauri desktop shell connected to a serverless Cloudflare Workers/Durable Objects core orchestrating CEO, CTO, Architect, and discipline triads across a 13-stage pipeline (P0–P12). Features CEO intake scoring (0–100), contract-first parallelism, one-time per-platform sign-in (API-first via NVIDIA NIM, Groq, Cloudflare Workers AI, Gemini & OpenRouter; local CDP browser second; manual handoff third), smart capability-slot substitution, encrypted device-keychain vault with 12–72h leases, isolated GitHub Actions sandboxes, and 3 human touchpoints (Gate A, Gate B, Consent Center) with 293/293 passing tests and 0 security findings across 192 files."
  },
  {
    id: "tabeeby",
    category: "project",
    tags: ["طبيبي", "tabeeby", "صحة", "صحي", "وزير الصحة", "اشعة", "أشعة", "xray", "mri", "ct", "دواء", "ادوية", "u-net", "resnet", "rag", "vr", "icu"],
    titleAr: "طبيبي (Tabeeby) — نظام تشغيل الرعاية الصحية الذكي",
    titleEn: "Tabeeby — AI Healthcare Operating System",
    url: "https://github.com/Osama-SysEng/Tabeeby",
    ar: "مشروع طبيبي (Tabeeby) هو أول نظام تشغيل رعاية صحية شامل بالذكاء الاصطناعي في مصر، فاز بالمركز الأول في Google Developer Festival Egypt 2025 وعُرض شخصياً على معالي وزير الصحة المصري. يتكون من 3 مستويات مشفرة بمعيار AES-256 (المريض، الطبيب، الباحث)، ويضم قاعدة بيانات لأكثر من 10,000 دواء مع فحص التفاعلات الدوائية، ونظام RAG طبي مدرب على +15,000 مستند سريري، ونموذج رؤية حاسوبية (U-Net + ResNet) يقرأ أشعة X-Ray وMRI وCT في أقل من 8 ثوانٍ بدقة 99.2%، ولوحة طبيب تتابع +12 علامة حيوية لـ 50 مريضاً متزامناً مع تكامل VR/AR للجراحة الافتراضية، ومبني بـ Python/FastAPI/Flask وPostgreSQL وQdrant وDocker.",
    en: "Tabeeby (github.com/Osama-SysEng/Tabeeby) is Egypt's first comprehensive AI Healthcare OS, 1st Place winner at Google DevFest Egypt 2025 and presented to the Minister of Health. Built with 3 AES-256 encrypted tiers (Patient, Physician, Researcher), a 10,000+ drug interaction database, clinical RAG across 15,000+ docs, U-Net + ResNet vision diagnostics (<8s for X-Ray/MRI/CT at 99.2% accuracy), 50-bed ICU telemetry (12+ vitals), and VR/AR surgical simulation using Python/FastAPI/Flask, PostgreSQL, Qdrant, and Docker."
  },
  {
    id: "al_laeeb",
    category: "project",
    tags: ["لعيب", "اللعيب", "laeeb", "كورة", "كرة", "مواهب", "رياضة", "وزير الشباب", "mediapipe", "33", "pose", "fifa", "scouting", "qdrant"],
    titleAr: "اللعّيب (Al-La'eeb) — منصة التنقيب عن مواهب كرة القدم بالذكاء الاصطناعي",
    titleEn: "Al-La'eeb — AI Football Talent Intelligence Platform",
    url: "https://github.com/Osama-SysEng/Al-La-eeb",
    ar: "منصة اللعّيب (Al-La'eeb) فائزة بالمركز الأول في مبادرة مليون مبرمج مصري 2025 وعُرضت على معالي وزير الشباب والرياضة. تعتمد على الرؤية الحاسوبية (OpenCV وMediaPipe) لتتبع 33 نقطة هيكلية عظمية بمعدل 30 إطار/ثانية، وتعلم الآلة (PyTorch وResNet وU-Net) لاستخراج 47 مقياس أداء حركي وفيزيائي مقارناً بقاعدة بيانات Qdrant تضم +10,000 لاعب محترف عالمي (FIFA/UEFA)، مع حماية ثنائية الطبقات ضد التزييف ومدرب صوتي ذكي بـ GPT-4o/Claude/Gemini يشمل +500 تمرين وتطبيق Flutter وبوابة FastAPI وPostgreSQL وRedis.",
    en: "Al-La'eeb (github.com/Osama-SysEng/Al-La-eeb) won 1st Place in Million Egyptian Programmers 2025 and was presented to the Minister of Youth & Sports. Combines OpenCV/MediaPipe 33-point skeletal tracking at 30 FPS, PyTorch/ResNet/U-Net computing 47 metrics benchmarked in Qdrant against 10,000+ FIFA/UEFA pros, anti-spoofing, bilingual NLP virtual coach (500+ drills), Flutter mobile app, FastAPI gateway, PostgreSQL, and Redis."
  },
  {
    id: "mawasilati",
    category: "project",
    tags: ["مواصلاتي", "mawasilati", "نقل", "مواصلات", "حافلات", "وزير النقل", "transit", "traffic", "websocket", "flutter", "alembic", "عامية"],
    titleAr: "مواصلاتي (Mawasilati) — تطبيق النقل الذكي الوطني الموحد",
    titleEn: "Mawasilati — National Multimodal Smart Transport Platform",
    url: "https://github.com/Osama-SysEng/Mawasilati",
    ar: "تطبيق مواصلاتي (Mawasilati) فاز بجائزة أفضل أثر مجتمعي في مؤتمر مصر للذكاء الاصطناعي (ITIDA / MCIT) وعُرض على معالي وزير النقل. يدمج 7 وسائل نقل عبر +500 خط و+3,200 محطة مع توقع الازدحام قبل 30 دقيقة وتقليل وقت الانتظار 35%. يضم Backend بـ FastAPI ومصادقة JWT حقيقية وتشفير bcrypt، وPostgreSQL مع Alembic migrations وRedis، وتطبيق Flutter مع خريطة حرارية للسائقين وتتبع حي عبر WebSocket (/ws/trip/{trip_id}) ومساعد ذكي بالعامية المصرية وتخطيط وتذاكر الرحلات واختبارات pytest في CI.",
    en: "Mawasilati (github.com/Osama-SysEng/Mawasilati) won Best Social Impact at Egypt AI Conference (ITIDA/MCIT) and was presented to the Minister of Transport. Unifies 7 transport modes across 500+ routes and 3,200+ stops with 30-min congestion prediction (-35% wait time), FastAPI + bcrypt/JWT auth, PostgreSQL + Alembic + Redis, Flutter app with live `/ws/trip/{trip_id}` WebSocket tracking, Egyptian-dialect NLP trip planner, and pytest CI."
  },
  {
    id: "ai_smart_engineer",
    category: "project",
    tags: ["المهندس الذكي", "smart engineer", "gieco", "الغرابلي", "خرسانة", "مكتب فني", "انشاءات", "مشاريع قومية", "ocr", "reconciliation"],
    titleAr: "المهندس الذكي (AI-Smart Engineer) — أتمتة المكتب الفني والـ ERP",
    titleEn: "AI-Smart Engineer — Engineering Intelligence & Automation Platform",
    url: "https://github.com/Osama-SysEng/AI-Smart-Engineer",
    ar: "منصة AI-Smart Engineer بُنيت لأتمتة عمليات المكتب الفني في شركة الغرابلي للأعمال الهندسية المتكاملة (GIECO) عبر 8 مشاريع قومية متزامنة. تتكون معماريتها من واجهة Next.js وبوابة FastAPI وخدمات للمصادقة والمشاريع والمستندات، متصلة بمحرك سير عمل و3 محركات (AI وData وAutomation) ومحرك مطابقة (Reconciliation Engine) ومحرك قرارات، لسحب البيانات من المخططات ومحطات الخرسانة والمواقع وكشف الفروقات وإرسال التقارير للإدارة آلياً.",
    en: "AI-Smart Engineer (github.com/Osama-SysEng/AI-Smart-Engineer) automates technical office operations across 8 concurrent mega-projects at GIECO. Built with Next.js + FastAPI API Gateway feeding Auth/Project/Document services, Workflow Engine, AI/Data/Automation engines, Reconciliation Engine, and Decision Engine for blueprint OCR and concrete-station vs site cross-validation."
  },
  {
    id: "allamni_apex",
    category: "project",
    tags: ["علمني", "علّمني", "allamni", "تعليم", "الجملي", "توأم رقمي", "وكلاء", "odoo", "adaptive", "mind map"],
    titleAr: "علّمني (Allamni Apex v3.0) — نظام تشغيل التعليم التكيفي الذكي",
    titleEn: "Allamni Apex v3.0 — AI-Native Adaptive Education OS",
    url: "https://github.com/Osama-SysEng/Allamni-Apex",
    ar: "منصة علّمني (Allamni-Apex v3.0) لمؤسسة الجملي التعليمية وهي نظام تعليم تكيفي مفتوح المصدر يضم 5 وكلاء AI متخصصين (Student Agent، Assessment Agent، Tutor Agent، Content Agent، Institution Agent) مع Orchestrator بمعرّفات تتبع، وحلقة ذكاء تعليمي متكاملة (Observe -> Profile -> Assess -> Reason -> Plan -> Teach -> Measure -> Adapt -> Act -> Verify -> Learn)، وتوأم تعلم رقمي لكل طالب، وخرائط ذهنية، وألعاب تفاعلية، وتلخيص صوتي وPDF، وتكامل Odoo على سحابة خاصة.",
    en: "Allamni Apex v3.0 (github.com/Osama-SysEng/Allamni-Apex) for El-Gamaly Foundation is an open-source AI-native adaptive education OS featuring 5 specialized agents (Student, Assessment, Tutor, Content, Institution) plus a traced Orchestrator, Digital Learning Twin, cognitive snapshots, mind maps, interactive games, audio/PDF lecture summaries, and Odoo integration."
  },
  {
    id: "ai_smart_monitor",
    category: "project",
    tags: ["المراقب الذكي", "smart monitor", "طبالي", "tabali", "شذوذ", "anomaly", "مخزون", "كاميرات", "تليجرام", "deterministic", "erp"],
    titleAr: "المراقب الذكي (AI-Smart Monitor) — الرقابة التشغيلية وكشف الشذوذ",
    titleEn: "The Smart Monitor (AI-Smart Monitor) — Operational & Anomaly Monitoring",
    url: "https://github.com/Osama-SysEng/ai-smart-monitor",
    ar: "منصة المراقب الذكي (ai-smart-monitor) لشركة طبالي (Tabali Company) بمسار بيانات من 16 مرحلة (من Ingestion وNormalization إلى Reconciliation وAnomaly Detection وSeverity/Financial Impact وAI Interpretation وERP Outbox وAudit). يتميز بمبدأ هندسي صارم: المطابقة والحسابات المالية قطعية (Deterministic) داخل Python/SQL بينما طبقة AI تفسيرية فقط لا تملك صلاحية تعديل البيانات، مع واجهة API عبر FastAPI (:8000/docs) ولوحة مراقبة (:5173) وتنبيهات تليجرام للإدارة و5 أقسام.",
    en: "The Smart Monitor (github.com/Osama-SysEng/ai-smart-monitor) for Tabali Company runs a 16-stage operational pipeline (Ingestion -> Normalization -> Reconciliation -> Anomaly Detection -> Financial Severity -> AI Interpretation -> ERP Outbox -> Audit). Enforces strict deterministic Python/SQL accounting where AI only interprets and never mutates financial facts, served via FastAPI + Dashboard + Docker."
  },
  {
    id: "the_hr",
    category: "project",
    tags: ["the hr", "the-hr", "hr", "موارد بشرية", "رواتب", "توظيف", "بيومتري", "سلاسل إمداد", "saas", "cv", "aisa"],
    titleAr: "The H.R — نظام إدارة الموارد البشرية SaaS بالذكاء الاصطناعي",
    titleEn: "THE H.R — AI-Powered SaaS Human Resources Operating System",
    url: "https://github.com/Osama-SysEng/the-hr",
    ar: "مشروع The H.R (مستودع the-hr) هو نظام تشغيل موارد بشرية SaaS مفتوح المصدر متعدد المستأجرين (Multi-tenant) بُني لمصنع أسمنت مصري خليجي متعدد الفروع (وله نسخة عرض حي Live Demo). يدير دورة حياة الموظف بالكامل: الحضور البيومتري، الرواتب، التوظيف بوحدة فحص ذكية تقيّم +500 سيرة ذاتية آلياً، سلاسل الإمداد، التحليلات، وتكامل المساعد الذكي AIsa AI.",
    en: "THE H.R (github.com/Osama-SysEng/the-hr) is an open-source multi-tenant AI HR Operating System SaaS built for a multi-branch Egyptian-Gulf cement manufacturer. Automates the full employee lifecycle: biometric attendance, payroll, AI CV screening (500+ resumes), supply chain, analytics, and AIsa AI integration."
  },
  {
    id: "safety_robot",
    category: "project",
    tags: ["روبوت", "سلامة", "safety robot", "arduino", "اردوينو", "أردوينو", "غاز", "iot", "sms", "ابن خلدون", "انذار"],
    titleAr: "روبوت الأمان (Safety Robot) — السلامة الصناعية وإنترنت الأشياء",
    titleEn: "Safety Robot — Industrial Safety IoT System",
    url: "https://github.com/Osama-SysEng/Safety-Robot",
    ar: "مشروع Safety-Robot لمؤسسة ابن خلدون هو نظام روبوت سلامة صناعية قائم على Arduino (C/C++) وخادم سحابي بـ Node.js ولوحة تحكم React تفاعلية بدون Redux. يكتشف تسرب الغازات الخطرة (مثل الغاز الطبيعي والبتروليوم) ويطلق إنذاراً صوتياً ومرئياً فورياً مع إغلاق الصمامات ذاتياً وإرسال رسائل SMS فورية، ويدعم وضع المحاكاة الكامل على الجهاز دون معدات إضافية.",
    en: "Safety Robot (github.com/Osama-SysEng/Safety-Robot) for Ibn Khaldoun Foundation is an Arduino C++ industrial IoT robot paired with a Node.js cloud backend and React dashboard (no Redux). Detects hazardous gas leaks, triggers audio/visual/SMS alerts with autonomous valve shutoff, and includes full local simulation mode."
  },
  {
    id: "ai_fleet_intelligence",
    category: "project",
    tags: ["اسطول", "أسطول", "اساطيل", "أساطيل", "fleet", "jordan", "أردن", "اردن", "موانئ", "telemetry", "gps", "telematics"],
    titleAr: "ذكاء الأساطيل (AI Fleet Intelligence) — تحليلات الأساطيل والنقل",
    titleEn: "AI Fleet Intelligence — Jordan Fleet & Telematics Platform",
    url: "https://github.com/Osama-SysEng/AI-Fleet-Intelligence",
    ar: "منصة AI-Fleet-Intelligence المصممة لهيئة الموانئ والشحن الأردنية تدعم استقبال بيانات Telemetry الحية عبر `POST /api/v1/telemetry` مع تحقق صارم من الحدود (السرعة 0–260 كم/س، الوقود 0–100%، الحرارة -40 إلى 180°م، إحداثيات WGS84)، ومنع التكرار لكل زوج `vehicle_id:sequence`، ومحرك مخالفات تفسيري بثلاث إشارات مع `requires_review=true` دائماً، ومسارات `/events` و`/audit` محمية برمز `X-Operator-Token` مع تخزين PostgreSQL ولوحة مراقبة Docker.",
    en: "AI Fleet Intelligence (github.com/Osama-SysEng/AI-Fleet-Intelligence) built for Jordanian Ports Authority provides validated `POST /api/v1/telemetry` ingestion (speed/fuel/temp/WGS84 bounds), idempotent `vehicle_id:sequence` deduplication, a 3-signal explainable violation engine (`requires_review=true`), token-protected `/events` & `/audit` endpoints, PostgreSQL storage, and Docker dashboard."
  },
  {
    id: "algeria_ai_sales_bot",
    category: "project",
    tags: ["الجزائر", "algeria", "مبيعات", "sales", "darja", "دارجة", "فرنسية", "leads", "crm", "fastapi"],
    titleAr: "Algeria AI Sales Bot — روبوت المبيعات الذكي للسوق الجزائري",
    titleEn: "Algeria AI Sales Bot — Intelligent CRM & Lead Automation",
    url: "https://github.com/Osama-SysEng/Algeria-AI-Sales-Bot",
    ar: "مشروع Algeria-AI-Sales-Bot هو روبوت مبيعات ذكاء اصطناعي لتمكين فرق المبيعات في السوق الجزائري: إدارة العملاء المحتملين (Leads)، وكشف نوايا محلي بالعربية والفرنسية والدارجة الجزائرية مع مسودات ردود ذكية ودعم LLM اختياري مع fallback محلي آمن. مبني بـ FastAPI مع حد معدل 120/دقيقة، ومنع تكرار `contact_reference` (409)، ومنع القفز بين مراحل البيع (422)، وبوابة موافقة بشرية قبل الإرسال الخارجي، ولوحة تحكم `/dashboard/`.",
    en: "Algeria AI Sales Bot (github.com/Osama-SysEng/Algeria-AI-Sales-Bot) empowers Algerian sales teams with lead management, Arabic/French/Algerian-Darja intent detection, optional external LLM with safe local fallback, FastAPI backend (120/min rate limit, 409 dedup, 422 stage-guard, human approval gate), and live `/dashboard/`."
  },
  {
    id: "skill_packs",
    category: "skills",
    tags: ["مهارات", "حزم", "skill", "skills", "ai-core-skill", "backend-data-skill", "devops-infra-skill", "security-quality-skill", "fullstack-skill", "iot-media-skill", "methodology-skill", "operations-skill", "docker", "fastapi", "flutter", "react", "supabase", "postgres", "rea"],
    titleAr: "حزم المهارات الـ 8 المفتوحة المصدر على GitHub",
    titleEn: "8 Open-Source Engineering Skill Packs on GitHub",
    url: "https://github.com/Osama-SysEng",
    ar: "نشر المهندس أسامة 8 حزم مهارات هندسية مفتوحة المصدر على GitHub: (1) ai-core-skill: وكلاء AI، RAG، رؤية حاسوبية، NLP عربي، استنتاج محلي، تشغيل نظام مستقل. (2) backend-data-skill: FastAPI، SQLAlchemy، Alembic، pytest، PostgreSQL، TimescaleDB، Redis، الخوارزميات والرياضيات. (3) devops-infra-skill: Docker، CI/CD، Edge Deploy، Cloudflare، VPS، الشبكات والسيرفرات ومراكز البيانات والمراقبة. (4) security-quality-skill: Secrets، JWT/RBAC، CodeQL، الخصوصية، الاختبارات، مراجعة الكود، SEO، تقليل الكمون. (5) fullstack-skill: Flutter، React/Next، Dashboards، ERP، Excel/PowerQuery، SPSS، PowerBI، Supabase. (6) iot-media-skill: Arduino، الحساسات، الروبوتات، التصميم التفاعلي و3D. (7) methodology-skill: Spec-driven Build، OS Transformation، Reverse Engineer Anything (REA)، Craft Anything. (8) operations-skill: التحكم بالمستندات والاستيراد، واللغات المتعددة (Rust، Python، C#، Dart، SQL، R).",
    en: "Osama published 8 open-source engineering skill packs on GitHub: (1) ai-core-skill (RAG, CV, Arabic NLP, Local Inference, OS Runtime), (2) backend-data-skill (FastAPI, SQLAlchemy, Alembic, pytest, PostgreSQL, TimescaleDB, Redis, Algorithms), (3) devops-infra-skill (Docker, CI/CD, Cloudflare, VPS, Networking, Servers, Datacenter, Observability), (4) security-quality-skill (Secrets, JWT/RBAC, CodeQL, Testing, Review, SEO, Latency), (5) fullstack-skill (Flutter, React/Next, ERP, Excel/PowerQuery, SPSS, PowerBI, Supabase), (6) iot-media-skill (Arduino, Sensors, Robotics, Live Design & 3D), (7) methodology-skill (Spec-driven Build, OS Transformation, REA, Craft Anything), and (8) operations-skill (Document control + Polyglot Rust, Python, C#, Dart, SQL, R)."
  },
  {
    id: "career_education",
    category: "career",
    tags: ["خبرة", "عمل", "شركة", "شركات", "طبالي", "غرابلي", "مراسم", "الجملي", "تعليم", "جامعة", "عين شمس", "iti", "شهادة", "شهادات", "جائزة", "جوائز", "وزير", "وزراء", "career", "experience", "education", "award"],
    titleAr: "المسيرة المهنية، التعليم، والجوائز",
    titleEn: "Career Journey, Education & Awards",
    url: "https://osama-syseng.github.io/Osama-EL_Shimy/#experience",
    ar: "المسيرة المهنية: مسؤول إدارة أنظمة IT بشركة طبالي (يناير 2026–الآن)؛ استشاري تقني مستقل لمشاريع في مصر والأردن والخليج (2025)؛ رئيس المكتب الفني لمشروعات القاهرة بشركة الغرابلي GIECO عبر 8 مشاريع قومية (2021–2024)؛ مدير تطوير تقني وSalesforce بمؤسسة الجملي (2022–2023)؛ مهندس IT بشركة المراسم الدولية عبر 4 ترقيات خلال عامين (2019–2021). التعليم: بكالوريوس هندسة البرمجيات جامعة عين شمس 2026 (الأول على الدفعة بامتياز مع مرتبة الشرف)، وماجستير هندسة الروبوتات والذكاء الاصطناعي بمعهد ITI، ومنح HICMIS والمنحة الكندية ومصر الرقمية ومعهد القوات المسلحة وAUC TOT. الجوائز: فائز محلي NASA Space Apps 2025، المركز الأول Google DevFest 2025، المركز الأول مليون مبرمج مصري 2025، المركز الأول Creativa×TIEC 2025، وأفضل أثر مجتمعي ITIDA/MCIT.",
    en: "Career: IT System Administrator at Tabali Company (Jan 2026–Present); Independent Technical Consultant across Egypt, Jordan & Gulf (2025); Head of Technical Office for Cairo Projects at GIECO across 8 mega-projects (2021–2024); Development Manager at El-Gamaly Foundation (2022–2023); IT Engineer at El-Marasem International with 4 consecutive promotions (2019–2021). Education: Top-of-class First-Class Honors BSc Software Engineering (Ain Shams University 2026), MSc Robotics & AI (ITI), plus HICMIS, Canadian Data Grant, Digital Egypt, Armed Forces AI, and AUC TOT."
  },
  {
    id: "conferences_contact",
    category: "conferences",
    tags: ["مؤتمر", "مؤتمرات", "روبوتات", "فنتك", "تكنولوجيا المال", "إنترنت الأشياء", "انترنت الاشياء", "انفيديا", "nvidia", "صور", "معرض", "تواصل", "واتساب", "ايميل", "بريد", "هاتف", "لينكد", "فيسبوك", "انستغرام", "conference", "fintech", "iot", "robotics", "contact", "whatsapp", "email"],
    titleAr: "المؤتمرات الدولية وقنوات التواصل المباشر",
    titleEn: "Conferences & Direct Contact Channels",
    url: "https://osama-syseng.github.io/Osama-EL_Shimy/#gallery",
    ar: "شارك المهندس أسامة الشيمي في مؤتمرات الذكاء الاصطناعي، ومؤتمر الروبوتات والأنظمة المستقلة (Robotics & AI Summit)، ومؤتمر تكنولوجيا المال (FinTech Innovation Summit)، ومعرض إنترنت الأشياء (IoT & Smart Systems Expo)، ومؤتمر شركة إنفيديا للذكاء الاصطناعي ومعالجات الرسوميات (NVIDIA AI & GPU Conference)، ومعرض الصور يضم 20 صورة موثقة. للتواصل المباشر: واتساب وهاتف +20 115 612 4827، البريد الإلكتروني ososama7979@gmail.com، GitHub: github.com/Osama-SysEng، LinkedIn: linkedin.com/in/osama-mohamed-57159a410.",
    en: "Eng. Osama El-Shimy participated in AI Conferences, Robotics & AI Summit, FinTech Innovation Summit, IoT & Smart Systems Expo, and NVIDIA AI & GPU Conference (20 photos showcased in the site gallery). Direct contact: WhatsApp/Phone +20 115 612 4827, Email ososama7979@gmail.com, GitHub github.com/Osama-SysEng, LinkedIn linkedin.com/in/osama-mohamed-57159a410."
  }
];

// Bilingual Arabic/English Normalization & RAG Retriever
(function() {
  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[^\p{L}\p{N}_-]+/gu, ' ')
      .trim();
  }

  window.retrieveOsamaContext = function(query, topK = 5) {
    const normQuery = normalizeText(query);
    const tokens = normQuery.split(/\s+/).filter(t => t.length >= 2);
    const docs = window.OSAMA_KNOWLEDGE_BASE || [];

    const scored = docs.map(doc => {
      const title = normalizeText(doc.titleAr + ' ' + doc.titleEn);
      const body = normalizeText(doc.ar + ' ' + doc.en);
      const tags = doc.tags.map(normalizeText);
      let score = 0;

      for (const tag of tags) {
        if (normQuery.includes(tag)) score += tag.length > 4 ? 10 : 6;
      }
      for (const tok of tokens) {
        if (title.includes(tok)) score += 5;
        if (tags.some(t => t.includes(tok))) score += 4;
        if (body.includes(tok)) score += 2;
      }
      return { doc, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const hits = scored.filter(s => s.score > 0).slice(0, topK);
    if (hits.length === 0) {
      return docs.filter(d => ['identity', 'oss_work', 'rust', 'skill_packs'].includes(d.id));
    }
    return hits.map(h => h.doc);
  };
})();
