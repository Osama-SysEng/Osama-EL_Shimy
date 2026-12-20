// Osama AI — Comprehensive Intelligent Conversational Engine (Bilingual AR/EN)
// Answers ANY question about Eng. Osama El-Shimy: Identity, Rust Language Engineering,
// All 8 GitHub Skill Packs, All 12 GitHub Projects (including OSS_Work), Conferences (AI, Robotics, FinTech, IoT, NVIDIA),
// Career, Education, Awards, Certifications, and Direct WhatsApp/Email Dispatch.
(function() {
  const OSAMA_PHONE = "201156124827";
  const OSAMA_EMAIL = "ososama7979@gmail.com";
  const GITHUB_PROFILE = "https://github.com/Osama-SysEng";
  const GITHUB_REPO = "https://github.com/Osama-SysEng/Osama-EL_Shimy";
  const LINKEDIN_URL = "https://www.linkedin.com/in/osama-mohamed-57159a410";
  const FACEBOOK_URL = "https://www.facebook.com/osama.mohamed.95524";
  const INSTAGRAM_URL = "https://www.instagram.com/osama.mohamed.95524";

  const conversationHistory = [];
  let userGeminiApiKey = localStorage.getItem('osama_gemini_api_key') || '';

  const osamaBrain = {
    identity: {
      fullNameAr: "أسامة محمد فتحي (المعروف بـ أسامة الشيمي / Osama EL_Shimy)",
      fullNameEn: "Osama Mohamed Fathy (known as Osama El-Shimy / Osama EL_Shimy)",
      titleAr: "مهندس نظم تكنولوجيا المعلومات · مهندس ومطور في لغة راست (Rust) نفسها · معماري الذكاء الاصطناعي والأتمتة",
      titleEn: "IT Systems Engineer · Rust Language Engineer & Developer · AI & Intelligent Automation Architect",
      currentRoleAr: "مسؤول إدارة أنظمة IT بشركة طبالي (Tabali Company) واستشاري تقني ومطور أنظمة مستقل",
      currentRoleEn: "IT System Administrator at Tabali Company & Independent Systems/Rust Consultant",
      locationAr: "القاهرة، جمهورية مصر العربية",
      locationEn: "Cairo, Egypt",
      experienceYears: "5+ سنوات خبرة عملية مثبتة منذ 2019"
    },

    rustExpertise: {
      ar: "🦀 **خبرة المهندس أسامة في هندسة وتطوير لغة راست (Rust Language Engineering):**\n" +
          "المهندس أسامة الشيمي ليس مجرد مستخدم للأدوات، بل هو **مهندس ومطور في لغة راست (Rust) نفسها** وتطبيقاتها في هندسة النظم والأداء الفائق:\n" +
          "• **تطوير لغة راست وأدواتها (Core & Systems):** بناء محركات تشغيل منخفضة المستوى (Low-Level Runtime)، وإدارة الذاكرة الآمنة بدون جامع قمامة (Zero-Cost Abstractions & Ownership/Borrowing)، وتطوير أدوات سطر الأوامر والمترجمات (CLI/Tooling).\n" +
          "• **التزامن والأداء العالي:** استخدام `Tokio` و`Async Rust` لبناء خدمات خلفية ووكلاء ذكاء اصطناعي سريعة وآمنة، وتكامل `FFI / PyO3` لربط كود Rust مع Python وC# لزيادة السرعة عشرات المرات.\n" +
          "• **تطبيقات الأنظمة والـ Edge:** تشغيل نماذج الاستنتاج المحلي (Local Inference)، ومحركات إنترنت الأشياء والروبوتات، وبروتوكولات الشبكات والأمان.",
      en: "🦀 **Eng. Osama's Expertise in Rust Language Engineering & Development:**\n" +
          "Eng. Osama El-Shimy is a **Rust Language Engineer & Core Systems Developer**:\n" +
          "• **Core Language & Systems Tooling:** Low-level systems architecture, memory-safe zero-cost abstractions, ownership/lifetimes mastery, and custom CLI/runtime tooling.\n" +
          "• **High-Concurrency & Performance:** Async systems with `Tokio`, high-throughput backends, and `FFI / PyO3` bindings bridging Rust with Python & C#.\n" +
          "• **Edge, IoT & AI Runtime:** Powering deterministic local inference, robotics telemetry, and secure systems infrastructure."
    },

    githubSkills: [
      { repo: "ai-core-skill", ar: "AI Core Skill: وكلاء الذكاء الاصطناعي، RAG، الرؤية الحاسوبية، معالجة العربية NLP، الاستنتاج المحلي، والتشغيل المستقل.", en: "AI Core Skill: AI Agents, RAG, Computer Vision, Arabic NLP, Local Inference, Autonomous OS Runtime." },
      { repo: "backend-data-skill", ar: "Backend & Data Skill: FastAPI، SQLAlchemy، Alembic، pytest، PostgreSQL، TimescaleDB، Redis، والخوارزميات والرياضيات.", en: "Backend & Data Skill: FastAPI, SQLAlchemy, Alembic, pytest, PostgreSQL, TimescaleDB, Redis, Algorithms & Math." },
      { repo: "devops-infra-skill", ar: "DevOps & Infra Skill: Docker، CI/CD، Edge Deploy، Cloudflare، VPS، الشبكات، السيرفرات، مراكز البيانات، والمراقبة.", en: "DevOps & Infra Skill: Docker, CI/CD, Edge Deploy, Cloudflare, VPS, Networking, Servers, Datacenter, Observability." },
      { repo: "security-quality-skill", ar: "Security & Quality Skill: تأمين Secrets، JWT/RBAC، CodeQL، الخصوصية، الاختبارات، مراجعة الكود، SEO، وتقليل الكمون.", en: "Security & Quality Skill: Secrets, JWT/RBAC, CodeQL, Privacy, Testing, Code Review, SEO, Latency & Compression." },
      { repo: "fullstack-skill", ar: "Full-Stack & BI Skill: Flutter، React/Next.js، Dashboards، أنظمة ERP، Excel/PowerQuery، SPSS، PowerBI، وSupabase.", en: "Full-Stack & BI Skill: Flutter, React/Next.js, Dashboards, ERP, Excel/PowerQuery, SPSS, PowerBI, Supabase." },
      { repo: "iot-media-skill", ar: "IoT & Media Skill: Arduino، المستشعرات، الروبوتات، التصميم التفاعلي Live Design، والتحريك ثلاثي الأبعاد 3D.", en: "IoT & Media Skill: Arduino, Sensors, Robotics, Live Design, Animation & 3D." },
      { repo: "methodology-skill", ar: "Methodology Skill: البناء الموجه بالمواصفات Spec-driven، تحول أنظمة التشغيل OS Transformation، الهندسة العكسية REA، وCraft Anything.", en: "Methodology Skill: Spec-driven Build, OS Transformation, Reverse Engineer Anything (REA), Craft Anything." },
      { repo: "operations-skill", ar: "Operations & Polyglot Skill: إدارة المستندات والاستيراد، والبرمجة متعددة اللغات: Rust، Python، C#، Dart، SQL، وR.", en: "Operations & Polyglot Skill: Imports & Document Control, plus Polyglot programming in Rust, Python, C#, Dart, SQL, and R." }
    ],

    conferences: {
      ar: "📸 **مشاركات المهندس أسامة في المؤتمرات الدولية والتقنية:**\n" +
          "• 🤖 **مؤتمر الروبوتات والأنظمة المستقلة (Robotics & AI Summit):** استعراض حلول الروبوتات الصناعية وسلامة المصانع (Safety Robot) وهندسة الروبوتات.\n" +
          "• 💳 **مؤتمر تكنولوجيا المال (FinTech Innovation Summit):** مناقشة البنية الآمنة للمدفوعات، وتحليل البيانات المالية، وتكامل أنظمة ERP والمحاسبة الذكية.\n" +
          "• 📡 **معرض إنترنت الأشياء والأنظمة الذكية (IoT & Smart Systems Expo):** حلول الحوسبة الطرفية Edge Computing وشبكات المستشعرات الذكية.\n" +
          "• 🟢 **مؤتمر شركة إنفيديا للذكاء الاصطناعي ومعالجات الرسوميات (NVIDIA AI & GPU Conference):** متابعة أحدث معماريات الحوسبة المتوازية GPU وتسريع نماذج الرؤية الحاسوبية والاستنتاج المحلي.\n" +
          "• 🧠 **مؤتمرات الذكاء الاصطناعي وورش العمل (AI Conference & Egypt AI):** محاضرات، لوحات نقاش، واستعراض مشاريع أمام الوزراء.",
      en: "📸 **Eng. Osama's Conference & Summit Appearances:**\n" +
          "• 🤖 **Robotics & Autonomous Systems Summit:** Industrial robotics, Safety Robot IoT architecture, and autonomous control.\n" +
          "• 💳 **FinTech Innovation Summit:** Secure financial pipelines, AI analytics dashboards, and ERP financial automation.\n" +
          "• 📡 **IoT & Smart Systems Expo:** Edge hardware gateways, sensor telemetry, and embedded systems.\n" +
          "• 🟢 **NVIDIA AI & GPU Conference:** GPU compute architectures, CUDA/vision acceleration, and local inference.\n" +
          "• 🧠 **AI Conferences & Keynotes:** Keynote panels, exhibition demos, and ministerial showcases."
    },

    projects: {
      tabeeby: {
        nameAr: "طبيبي (Tabeeby)",
        nameEn: "Tabeeby AI Health OS",
        repo: "https://github.com/Osama-SysEng/Tabeeby",
        awardAr: "المركز الأول في Google DevFest Egypt 2025 · عُرض مباشرة على معالي وزير الصحة والسكان",
        awardEn: "1st Place at Google DevFest Egypt 2025 · Presented to the Egyptian Minister of Health",
        tech: "FastAPI, U-Net + ResNet, RAG (15k docs), Qdrant, WebSockets, AES-256, VR/AR",
        detailsAr: "نظام تشغيل رعاية صحية ذكي ببنية ثلاثية الطبقات مشفرة بـ AES-256. روبوت طبي RAG مدرب على 15,000+ وثيقة سريرية، ونموذج رؤية حاسوبية يقرأ أشعات X-Ray و MRI و CT في أقل من 8 ثوانٍ بدقة 99.2%، مع لوحة تحكم فورية تتابع 12+ علامة حيوية لـ 50 مريضاً في وقت واحد ومحاكاة جراحية VR/AR.",
        detailsEn: "AI Healthcare OS with 3-tier AES-256 encrypted architecture, clinical RAG across 15,000 documents, sub-8-second vision diagnostics (X-Ray/MRI/CT) at 99.2% accuracy, and 50-bed real-time ICU telemetry."
      },
      laeeb: {
        nameAr: "اللعّيب (Al-La'eeb)",
        nameEn: "Al-La'eeb AI Football Scouting",
        repo: "https://github.com/Osama-SysEng/Al-La-eeb",
        awardAr: "المركز الأول في مبادرة مليون مبرمج مصري 2025 · عُرض مباشرة على معالي وزير الشباب والرياضة",
        awardEn: "1st Place at Million Egyptian Programmers 2025 · Presented to the Minister of Youth & Sports",
        tech: "Computer Vision, MediaPipe, Pose Estimation, Anti-Spoofing, Arabic/English NLP",
        detailsAr: "منصة ذكية للتنقيب عن المواهب الرياضية بتتبع 33 نقطة هيكلية عظمية بمعدل 30 إطار/ثانية، وحساب 47 مؤشر أداء حركي وفيزيائي ومقارنتها بقاعدة بيانات 10,000 لاعب محترف عالمياً، مع خوارزمية لاكتشاف تزييف الفيديوهات ومدرب صوتي ناطق بالعربية والإنجليزية.",
        detailsEn: "Computer-vision scouting platform tracking 33 skeletal body landmarks at 30 FPS, benchmarking 47 biometric metrics against 10,000 global pros, with anti-spoofing and bilingual AI audio coaching."
      },
      mawasilati: {
        nameAr: "مواصلاتي (Mawasilati)",
        nameEn: "Mawasilati Smart Transit",
        repo: "https://github.com/Osama-SysEng/Mawasilati",
        awardAr: "أفضل أثر مجتمعي في مؤتمر مصر للذكاء الاصطناعي (ITIDA / MCIT) · عُرض على معالي وزير النقل",
        awardEn: "Best Social Impact at Egypt AI Conference (ITIDA/MCIT) · Presented to the Minister of Transport",
        tech: "IoT Telemetry, Graph Optimization, Traffic Prediction, Egyptian NLP, Flutter",
        detailsAr: "شبكة وطنية ذكية لإدارة النقل العام وتتبع الأساطيل، تدمج 7 وسائل نقل عبر 500+ خط، وتتنبأ بحركة المرور والازدحام حتى 30 دقيقة مقدماً، مع تقليل زمن انتظار الركاب بنسبة 35% ومساعد تفاعلي بالعامية المصرية.",
        detailsEn: "National smart transit network unifying 7 transport modes and 500+ routes, predicting congestion 30 minutes ahead and reducing commuter wait times by 35%."
      },
      oss: {
        nameAr: "OSS Work — مصنع البرمجيات بالذكاء الاصطناعي (AI Software Factory)",
        nameEn: "OSS Work — AI Software Factory",
        repo: "https://github.com/Osama-SysEng/OSS_Work",
        awardAr: "الفائز المحلي في تحدي ناسا لتطبيقات الفضاء NASA Space Apps 2025 · المركز الأول بهاكاثون TIEC/Creativa (260+ مشروع)",
        awardEn: "Local Winner at NASA Space Apps Challenge 2025 (551 global events) · 1st Place at Creativa/TIEC Hackathon (260+ teams)",
        tech: "Rust/Tauri Agent, TypeScript, Cloudflare Workers, 13-Stage P0–P12, GitHub Actions, Encrypted Vault, NVIDIA NIM / Groq / Gemini",
        detailsAr: "مصنع برمجيات متكامل يعمل خلف نافذة محادثة واحدة: وكيل محلي خفيف مبني بـ Rust/Tauri (مثبّت ≤ 30 ميجابايت، ~200 ميجابايت RAM، بدون Docker) متصل بنواة سحابية على Cloudflare Workers تدير شركة وكلاء متخصصين (CEO وCTO وArchitect وفرق ثلاثية) عبر 13 مرحلة (P0–P12) مع تقييم الاكتمال (0–100) وتجميد العقود (REA) وبوابات الأدلة. ينفّذ عبر API أولاً (NVIDIA NIM، Groq، Cloudflare Workers AI، OpenCode Zen، Gemini، OpenRouter) ثم المتصفح المحلي بتسجيل دخول مرة واحدة لكل منصة، مع الاستبدال الذكي للمنصات وخزنة مفاتيح مشفرة بمفاتيح الأجهزة وأذونات زمنية (12–72 ساعة) وتشغيل معزول في GitHub Actions (293 اختباراً ناجحاً و0 ثغرات أمنية).",
        detailsEn: "An integrated AI Software Factory behind a single chat window: a lightweight local Rust/Tauri agent (≤30 MB installer, ~200 MB idle RAM, no Docker) connected to a serverless Cloudflare Workers core orchestrating specialist agents (CEO, CTO, Architect, and discipline triads) across a 13-stage pipeline (P0–P12). Supports one-time per-platform sign-in (API-first across NVIDIA NIM, Groq, Cloudflare AI, Gemini & OpenRouter, local browser second, manual handoff third), smart substitution, encrypted keychain vault with time-boxed leases, and isolated GitHub Actions sandboxes (293 passing tests, 0 security findings)."
      },
      smartEngineer: {
        nameAr: "المهندس الذكي (AI-Smart Engineer)",
        nameEn: "AI-Smart Engineer",
        repo: "https://github.com/Osama-SysEng/AI-Smart-Engineer",
        awardAr: "شركة الغرابلي للأعمال الهندسية المتكاملة (GIECO)",
        awardEn: "El-Gharably Engineering Company (GIECO)",
        tech: "Python, ERP, Project Management, Document Analysis, Orchestration Agents",
        detailsAr: "منصة هندسة ذكية شاملة لإدارة المشاريع وتحليل المستندات وأتمتة المكتب الفني ومطابقة بيانات محطات الخرسانة عبر 8 مشاريع قومية متزامنة.",
        detailsEn: "Comprehensive engineering automation platform for ERP, document analysis, orchestration agents, and real-time concrete/site reconciliation across 8 mega-projects."
      },
      allamni: {
        nameAr: "علّمني (Allamni Apex)",
        nameEn: "Allamni Apex",
        repo: "https://github.com/Osama-SysEng/Allamni-Apex",
        awardAr: "مؤسسة الجملي التعليمية · مفتوح المصدر",
        awardEn: "El-Gamaly Educational Foundation · Open Source",
        tech: "5 AI Agents, Digital Learning Twin, Adaptive Assessment, Odoo, Private Cloud",
        detailsAr: "منصة تعليم تكيفية ذكية تضم 5 وكلاء ذكاء اصطناعي وتوأماً رقمياً للتعلم، مع تكامل Odoo، وتلخيص المحاضرات بالصوت وPDF، وخرائط ذهنية وتقييمات تكيفية.",
        detailsEn: "Adaptive learning platform with 5 AI agents, digital learning twin, Odoo integration, audio lecture summaries, mind-mapping, and biweekly adaptive assessments."
      },
      smartMonitor: {
        nameAr: "المراقب الذكي (AI-Smart Monitor)",
        nameEn: "AI-Smart Monitor",
        repo: "https://github.com/Osama-SysEng/ai-smart-monitor",
        awardAr: "شركة طبالي (Tabali Company) · Production Grade",
        awardEn: "Tabali Company · Production Grade",
        tech: "Anomaly Detection, Data Unification, ERP Integration, Camera Stream, Telegram API",
        detailsAr: "نظام مراقبة ذكي لأعمال المؤسسة يكشف الشذوذ ويوحد البيانات ويربط الكاميرات وتنبيهات تليجرام الفورية للإدارة و5 أقسام عبر المتصفح.",
        detailsEn: "Production-grade enterprise monitoring platform with anomaly detection, ERP integration, camera analytics, and instant Telegram alerts."
      },
      theHr: {
        nameAr: "The H.R (نظام إدارة الموارد البشرية SaaS)",
        nameEn: "The H.R AI SaaS",
        repo: "https://github.com/Osama-SysEng/the-hr",
        awardAr: "مصنع أسمنت مصري خليجي (متعدد الفروع) · مفتوح المصدر",
        awardEn: "Egyptian-Gulf Cement Manufacturer · Open Source",
        tech: "AI-Powered HR SaaS, Biometric Attendance, Payroll, Recruitment, Supply Chain",
        detailsAr: "نظام إدارة موارد بشرية SaaS ذكي ومفتوح المصدر يشمل الحضور البيومتري والرواتب والتوظيف (فحص 500+ سيرة ذاتية بالذكاء الاصطناعي) وسلسلة الإمداد والتحليلات.",
        detailsEn: "Open-source AI-powered HR SaaS covering biometric attendance, payroll, AI recruitment (500+ CVs), supply chain, and analytics."
      },
      safetyRobot: {
        nameAr: "روبوت الأمان (Safety Robot)",
        nameEn: "Safety Robot IoT",
        repo: "https://github.com/Osama-SysEng/Safety-Robot",
        awardAr: "مؤسسة ابن خلدون · Simulation-Ready",
        awardEn: "Ibn Khaldoun Foundation · Simulation-Ready",
        tech: "Arduino (C/C++), Gas & Hazard Sensors, Cloud Dashboard, Real-Time Alarms",
        detailsAr: "روبوت سلامة صناعية مبني على IoT لكشف تسرب الغاز والحوادث وإطلاق إنذار فوري وإغلاق الصمامات ذاتياً مع لوحة تحكم سحابية.",
        detailsEn: "Industrial IoT safety robot detecting gas leaks and hazards with instant alerts, autonomous valve shutoff, and cloud telemetry dashboard."
      },
      fleetIntel: {
        nameAr: "ذكاء الأساطيل (AI Fleet Intelligence)",
        nameEn: "AI Fleet Intelligence",
        repo: "https://github.com/Osama-SysEng/AI-Fleet-Intelligence",
        awardAr: "هيئة الموانئ والشحن الأردنية · Telematics + AI",
        awardEn: "Jordanian Shipping & Ports Authority · Telematics + AI",
        tech: "Python, Telematics + AI, Risk Analysis, Violation Detection, Interactive Dashboard",
        detailsAr: "نظام ذكاء اصطناعي لإدارة الأساطيل البرية والبحرية، يحلل المخاطر ويكشف الانتهاكات ويتابع المسارات عبر Telematics + AI ولوحة تفاعلية.",
        detailsEn: "AI fleet management platform combining telematics and AI for risk analysis, violation detection, and live cargo/vehicle tracking."
      },
      algeriaBot: {
        nameAr: "روبوت مبيعات الجزائر الذكي (Algeria AI Sales Bot)",
        nameEn: "Algeria AI Sales Bot",
        repo: "https://github.com/Osama-SysEng/Algeria-AI-Sales-Bot",
        awardAr: "مصمم خصيصاً للسوق الجزائري",
        awardEn: "Tailored for the Algerian Commercial Market",
        tech: "Python, AI Sales Automation, Lead Management, Interactive Dashboard",
        detailsAr: "روبوت مبيعات ذكاء اصطناعي للسوق الجزائري لتتبع العملاء وإدارة الفرص البيعية (Lead Management) مع لوحة تحكم تفاعلية.",
        detailsEn: "AI sales bot built for the Algerian market featuring automated customer tracking, lead management, and an interactive dashboard."
      }
    },

    honors: [
      "فائز محلي في تحدي ناسا لتطبيقات الفضاء NASA Space Apps Challenge 2025 (من بين 551 حدثاً حول العالم)",
      "استعراض 3 ابتكارات شخصياً أمام 3 وزراء في الحكومة المصرية (الصحة، الشباب والرياضة، والنقل)",
      "المركز الأول في مهرجان مطوري جوجل مصر Google DevFest Egypt 2025 (200+ فريق)",
      "المركز الأول في مبادرة مليون مبرمج مصري 2025",
      "المركز الأول في هاكاثون الذكاء الاصطناعي 2025 (Creativa × TIEC) بين أكثر من 260 مشروعاً",
      "جائزة أفضل أثر مجتمعي في مؤتمر مصر للذكاء الاصطناعي من وزارة الاتصالات ITIDA / MCIT",
      "المركز الأول على الدفعة بمرتبة الشرف والامتياز في هندسة البرمجيات بجامعة عين شمس"
    ],

    education: {
      bsc: "بكالوريوس هندسة البرمجيات — جامعة عين شمس (2026) — الأول على الدفعة بامتياز مع مرتبة الشرف",
      msc: "ماجستير هندسة الروبوتات والذكاء الاصطناعي — معهد تكنولوجيا المعلومات ITI (وزارة الاتصالات)",
      fellowships: "منحة HICMIS لنظم المعلومات الإدارية، المنحة الكندية المتقدمة لتحليل البيانات، مبادرة مصر الرقمية، معهد القوات المسلحة للذكاء الاصطناعي، واعتماد تدريب المدربين TOT من الجامعة الأمريكية AUC، بالإضافة لدورات SQL وAI Automation."
    }
  };

  function getActiveLang() {
    return document.documentElement.getAttribute('lang') || 'ar';
  }

  function generateDispatchCard(userMsg) {
    const lang = getActiveLang();
    const encoded = encodeURIComponent(userMsg ? userMsg : (lang === 'ar' ? 'مرحباً مهندس أسامة الشيمي، أرغب في التواصل معك بخصوص مشروع / فرصة عمل.' : 'Hello Eng. Osama El-Shimy, I would like to connect regarding an opportunity.'));
    const waUrl = `https://wa.me/${OSAMA_PHONE}?text=${encoded}`;
    const mailUrl = `mailto:${OSAMA_EMAIL}?subject=${encodeURIComponent(lang === 'ar' ? 'رسالة عبر منصة أسامة الشيمي' : 'Message via Osama Platform')}&body=${encoded}`;

    if (lang === 'ar') {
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

  async function callGeminiApi(userPrompt) {
    if (!userGeminiApiKey) return null;

    const systemInstruction = `أنت المساعد الذكي الرسمي والناطق باسم المهندس أسامة محمد فتحي (أسامة الشيمي / Osama EL_Shimy).
المعلومات المعتمدة عن أسامة:
- الدور والهوية: مهندس نظم تكنولوجيا المعلومات، ومهندس ومطور في لغة راست (Rust) نفسها (Systems, Tokio, Async, FFI/PyO3, Memory-safe engineering)، ومعماري أتمتة ذكية وذكاء اصطناعي.
- الوظيفة الحالية: مسؤول إدارة أنظمة IT بشركة طبالي (Tabali Company) منذ يناير 2026، واستشاري تقني ومطور مستقل.
- الخبرة السابقة: مدير المكتب الفني لقطاع مشروعات القاهرة بشركة الغرابلي GIECO (2021-2024، 8 مشاريع قومية)، مدير تطوير تقني بمؤسسة الجملي التعليمية (2022-2023)، مهندس IT بشركة المراسم الدولية (2019-2021، 4 ترقيات في سنتين).
- التعليم: بكالوريوس هندسة البرمجيات جامعة عين شمس 2026 (الأول على الدفعة بامتياز مع مرتبة الشرف)، وماجستير هندسة الروبوتات والذكاء الاصطناعي بمعهد ITI.
- الجوائز: فائز محلي في NASA Space Apps 2025 (من 551 حدثاً)، المركز الأول في Google DevFest Egypt 2025 (طبيبي)، المركز الأول في مليون مبرمج مصري 2025 (اللعيب)، المركز الأول في AI Hackathon Creativa x TIEC (260+ مشروع)، أفضل أثر مجتمعي ITIDA/MCIT (مواصلاتي). عرض 3 مشاريع أمام وزراء الصحة والرياضة والنقل في مصر.
- مستودعات GitHub (20 مستودعاً): 8 حزم مهارات (ai-core-skill, backend-data-skill, devops-infra-skill, security-quality-skill, fullstack-skill, iot-media-skill, methodology-skill, operations-skill) و12 مشروعاً (OSS_Work, Osama-EL_Shimy, Tabeeby, Al-La-eeb, Mawasilati, AI-Smart-Engineer, Allamni-Apex, ai-smart-monitor, the-hr, Safety-Robot, AI-Fleet-Intelligence, Algeria-AI-Sales-Bot).
- المؤتمرات: مؤتمر الذكاء الاصطناعي، مؤتمر الروبوتات، مؤتمر تكنولوجيا المال FinTech، مؤتمر إنترنت الأشياء IoT، ومؤتمر شركة إنفيديا NVIDIA AI & GPU.
- التواصل: واتساب/هاتف +201156124827، بريد ososama7979@gmail.com، GitHub: github.com/Osama-SysEng.
أجب عن أي سؤال يسأله الزائر بدقة وود واحترافية بنفس لغة السائل (عربي أو إنجليزي).`;

    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${userGeminiApiKey}`;
      const payload = {
        contents: [
          { role: 'user', parts: [{ text: `${systemInstruction}\n\nسؤال المستخدم: ${userPrompt}` }] }
        ]
      };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data.candidates[0].content.parts[0].text;
    } catch (e) {
      return null;
    }
  }

  // Multi-intent & comprehensive knowledge synthesis
  function composeDynamicResponse(query) {
    const q = query.toLowerCase().trim();
    const isArabicQuery = /[\u0600-\u06FF]/.test(q);
    const lang = isArabicQuery ? 'ar' : (q.length > 0 ? (getActiveLang() === 'ar' && !/[a-z]{3,}/.test(q) ? 'ar' : 'en') : getActiveLang());
    const useAr = isArabicQuery || (!/[a-z]{3,}/.test(q) && getActiveLang() === 'ar');

    const matchesAny = (words) => words.some(w => q.includes(w));
    const sections = [];

    // 1. Rust Language Engineering
    if (matchesAny(['راست', 'رست', 'rust', 'cargo', 'tokio', 'ffi', 'pyo3', 'مترجم', 'لغة البرمجة', 'memory'])) {
      sections.push(useAr ? osamaBrain.rustExpertise.ar : osamaBrain.rustExpertise.en);
    }

    // 2. GitHub Skill Packs & Technical Skills
    if (matchesAny(['مهار', 'ستاك', 'تقني', 'لغات', 'ادوات', 'أدوات', 'حزم', 'skill', 'stack', 'tech', 'github', 'غيت', 'جيت', 'بايثون', 'python', 'docker', 'fastapi', 'flutter', 'react', 'erp', 'sap', 'odoo', 'salesforce', 'devops', 'security', 'امان', 'أمان', 'سحاب'])) {
      const list = osamaBrain.githubSkills.map(s => `• **${s.repo}**: ${useAr ? s.ar.split(': ')[1] : s.en.split(': ')[1]}`).join('\n');
      if (useAr) {
        sections.push(
          `🛠️ **المهارات التقنية وحزم المهارات الـ 8 على GitHub:**\n` +
          `إلى جانب كونه **مهندس ومطور في لغة راست (Rust) نفسها**، نشر المهندس أسامة 8 حزم مهارات مفتوحة المصدر على حسابه [github.com/Osama-SysEng](${GITHUB_PROFILE}):\n\n` +
          `${list}\n\n` +
          `<a href="#skills" onclick="document.getElementById('ai-close-btn').click()" class="inline-block mt-2 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs">🔍 عرض قسم المهارات التفاعلي</a>`
        );
      } else {
        sections.push(
          `🛠️ **Technical Arsenal & 8 Open-Source GitHub Skill Packs:**\n` +
          `Alongside being a **Rust Language Engineer & Developer**, Osama published 8 modular skill repositories at [github.com/Osama-SysEng](${GITHUB_PROFILE}):\n\n` +
          `${list}`
        );
      }
    }

    // 3. Conferences & Photos
    if (matchesAny(['مؤتمر', 'مؤتمرات', 'معرض', 'صور', 'روبوت', 'تكنولوجيا المال', 'فنتك', 'انترنت الاشياء', 'إنترنت الأشياء', 'انفيديا', 'نفيديا', 'conference', 'summit', 'expo', 'robotics', 'fintech', 'iot', 'nvidia', 'gtc', 'photo', 'gallery'])) {
      const btn = useAr
        ? `<a href="#gallery" onclick="document.getElementById('ai-close-btn').click()" class="inline-block mt-2 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs">📸 الانتقال إلى معرض صور المؤتمرات</a>`
        : `<a href="#gallery" onclick="document.getElementById('ai-close-btn').click()" class="inline-block mt-2 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs">📸 Open Conferences Photo Gallery</a>`;
      sections.push((useAr ? osamaBrain.conferences.ar : osamaBrain.conferences.en) + '\n\n' + btn);
    }

    // 4. Specific Projects
    if (matchesAny(['طبيبي', 'tabeeby', 'صحي', 'وزير الصحة', 'أشعة', 'اشعة', 'xray', 'mri', 'طب'])) {
      const p = osamaBrain.projects.tabeeby;
      sections.push(useAr
        ? `🩺 **مشروع ${p.nameAr}:**\n• **التكريم:** ${p.awardAr}\n• **التقنيات:** ${p.tech}\n• **التفاصيل:** ${p.detailsAr}\n<button onclick="openProjectModal('tabeeby')" class="mt-2 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs">🧪 تشغيل محاكي طبيبي</button>`
        : `🩺 **${p.nameEn}:**\n• **Honor:** ${p.awardEn}\n• **Stack:** ${p.tech}\n• **Details:** ${p.detailsEn}\n<button onclick="openProjectModal('tabeeby')" class="mt-2 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs">🧪 Launch Tabeeby Simulator</button>`);
    }
    if (matchesAny(['لعيب', 'اللعيب', 'laeeb', 'كورة', 'كرة', 'رياض', 'وزير الشباب', 'scout', 'football'])) {
      const p = osamaBrain.projects.laeeb;
      sections.push(useAr
        ? `⚽ **منصة ${p.nameAr}:**\n• **التكريم:** ${p.awardAr}\n• **التقنيات:** ${p.tech}\n• **التفاصيل:** ${p.detailsAr}\n<button onclick="openProjectModal('laeeb')" class="mt-2 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs">🧪 تجربة محاكي اللعيب</button>`
        : `⚽ **${p.nameEn}:**\n• **Honor:** ${p.awardEn}\n• **Stack:** ${p.tech}\n• **Details:** ${p.detailsEn}\n<button onclick="openProjectModal('laeeb')" class="mt-2 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs">🧪 Launch Al-La'eeb Simulator</button>`);
    }
    if (matchesAny(['مواصلاتي', 'mawasilati', 'نقل', 'حافلات', 'وزير النقل', 'transit', 'traffic'])) {
      const p = osamaBrain.projects.mawasilati;
      sections.push(useAr
        ? `🚍 **تطبيق ${p.nameAr}:**\n• **الجائزة:** ${p.awardAr}\n• **التقنيات:** ${p.tech}\n• **التفاصيل:** ${p.detailsAr}\n<button onclick="openProjectModal('mawasilati')" class="mt-2 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs">🧪 تشغيل محاكي مواصلاتي</button>`
        : `🚍 **${p.nameEn}:**\n• **Honor:** ${p.awardEn}\n• **Stack:** ${p.tech}\n• **Details:** ${p.detailsEn}\n<button onclick="openProjectModal('mawasilati')" class="mt-2 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs">🧪 Launch Mawasilati Simulator</button>`);
    }
    if (matchesAny(['ناسا', 'nasa', 'space', 'os_v1', 'oss', 'مصنع البرمجيات', 'software factory', 'platform conductor', 'cloudflare', 'tauri', 'p0-p12'])) {
      const p = osamaBrain.projects.oss;
      sections.push(useAr
        ? `🏭 **${p.nameAr}:**\n• **الجائزة:** ${p.awardAr}\n• **المعمارية والتقنيات:** ${p.tech}\n• **الوصف الكامل:** ${p.detailsAr}\n🔗 [المستودع على GitHub (OSS_Work)](${p.repo})\n<button onclick="openProjectModal('oss')" class="mt-2 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs">⚡ فتح محاكي OSS Work</button>`
        : `🏭 **${p.nameEn}:**\n• **Award:** ${p.awardEn}\n• **Stack:** ${p.tech}\n• **Details:** ${p.detailsEn}\n🔗 [GitHub Repo (OSS_Work)](${p.repo})\n<button onclick="openProjectModal('oss')" class="mt-2 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs">⚡ Open OSS Work Simulator</button>`);
    }
    if (matchesAny(['the-hr', 'the hr', 'hr', 'موارد بشرية', 'توظيف', 'بيومتر', 'رواتب', 'اسمنت', 'أسمنت'])) {
      const p = osamaBrain.projects.theHr;
      sections.push(useAr
        ? `👥 **${p.nameAr}:**\n${p.detailsAr}\n🔗 [المستودع على GitHub](${p.repo})`
        : `👥 **${p.nameEn}:**\n${p.detailsEn}\n🔗 [GitHub Repo](${p.repo})`);
    }
    if (matchesAny(['علمني', 'علّمني', 'allamni', 'تعليم', 'جملي', 'odoo'])) {
      const p = osamaBrain.projects.allamni;
      sections.push(useAr
        ? `📚 **${p.nameAr}:**\n${p.detailsAr}\n🔗 [المستودع على GitHub](${p.repo})`
        : `📚 **${p.nameEn}:**\n${p.detailsEn}\n🔗 [GitHub Repo](${p.repo})`);
    }
    if (matchesAny(['اسطول', 'أسطول', 'اساطيل', 'أساطيل', 'fleet', 'أردن', 'اردن', 'موانئ', 'روبوت السلامة', 'safety', 'غاز', 'اردوينو', 'أردوينو'])) {
      const sr = osamaBrain.projects.safetyRobot;
      const fl = osamaBrain.projects.fleetIntel;
      sections.push(useAr
        ? `🤖 **${sr.nameAr} & 🚢 ${fl.nameAr}:**\n• **${sr.nameAr}:** ${sr.detailsAr} ([GitHub](${sr.repo}))\n• **${fl.nameAr}:** ${fl.detailsAr} ([GitHub](${fl.repo}))`
        : `🤖 **${sr.nameEn} & 🚢 ${fl.nameEn}:**\n• **${sr.nameEn}:** ${sr.detailsEn} ([GitHub](${sr.repo}))\n• **${fl.nameEn}:** ${fl.detailsEn} ([GitHub](${fl.repo}))`);
    }
    if (matchesAny(['الجزائر', 'algeria', 'مبيعات', 'sales', 'مراقب', 'monitor', 'مهندس ذكي', 'smart engineer'])) {
      const ag = osamaBrain.projects.algeriaBot;
      const sm = osamaBrain.projects.smartMonitor;
      const se = osamaBrain.projects.smartEngineer;
      sections.push(useAr
        ? `📊 **أنظمة الأعمال والأتمتة المؤسسية:**\n• **${sm.nameAr}:** ${sm.detailsAr}\n• **${se.nameAr}:** ${se.detailsAr}\n• **${ag.nameAr}:** ${ag.detailsAr}`
        : `📊 **Enterprise & Automation Systems:**\n• **${sm.nameEn}:** ${sm.detailsEn}\n• **${se.nameEn}:** ${se.detailsEn}\n• **${ag.nameEn}:** ${ag.detailsEn}`);
    }

    // All projects overview
    if (matchesAny(['مشاريع', 'ابتكارات', 'انجازات', 'إنجازات', 'اعمال', 'أعمال', 'projects', 'portfolio', 'built', 'work']) && sections.length === 0) {
      if (useAr) {
        sections.push(
          `⚡ **أبرز المشاريع والابتكارات (12 مشروعاً على GitHub):**\n` +
          `1. 🏭 **OSS Work (AI Software Factory)** — مصنع برمجيات بـ Rust/Tauri + Cloudflare Workers وخط 13 مرحلة P0–P12 (فائز محلي في ناسا 2025).\n` +
          `2. 🩺 **طبيبي Tabeeby** — الأول في Google DevFest (عُرض على وزير الصحة).\n` +
          `3. ⚽ **اللعّيب Al-La'eeb** — الأول في مليون مبرمج (عُرض على وزير الرياضة).\n` +
          `4. 🚍 **مواصلاتي Mawasilati** — أفضل أثر مجتمعي ITIDA (عُرض على وزير النقل).\n` +
          `5. 🏗️ **AI-Smart Engineer** (GIECO) و 📊 **AI-Smart Monitor** (طبالي).\n` +
          `6. 👥 **The H.R** SaaS و 📚 **Allamni Apex** (5 وكلاء AI) و 🤖 **Safety Robot** و 🚢 **AI Fleet Intelligence** و 🇩🇿 **Algeria AI Sales Bot**.\n\n` +
          `اسألني عن أي مشروع بالاسم لأعرض لك تفاصيله ومعمارية تشغيله!`
        );
      } else {
        sections.push(
          `⚡ **Key Innovations (12 GitHub Projects):**\n` +
          `1. 🏭 **OSS Work (AI Software Factory)** — Rust/Tauri + Cloudflare Workers 13-stage P0–P12 software factory (NASA Space Apps 2025 Local Winner).\n` +
          `2. 🩺 **Tabeeby** — 1st at Google DevFest (presented to Minister of Health).\n` +
          `3. ⚽ **Al-La'eeb** — 1st at 1M Programmers (presented to Minister of Youth & Sports).\n` +
          `4. 🚍 **Mawasilati** — Best Social Impact ITIDA (presented to Minister of Transport).\n` +
          `5. 🏗️ **AI-Smart Engineer**, 📊 **AI-Smart Monitor**, 👥 **The H.R**, 📚 **Allamni Apex**, 🤖 **Safety Robot**, 🚢 **AI Fleet Intelligence**, and 🇩🇿 **Algeria AI Sales Bot**.`
        );
      }
    }

    // 5. Awards & Ministerial presentations
    if (matchesAny(['جائز', 'جوائز', 'تكريم', 'فوز', 'وزير', 'وزراء', 'award', 'prize', 'honor', 'minister', 'won'])) {
      if (useAr) {
        sections.push(`🏆 **الجوائز والتقديرات الرسمية:**\n` + osamaBrain.honors.map(h => `• ${h}`).join('\n'));
      } else {
        sections.push(
          `🏆 **Major Awards & Ministerial Recognition:**\n` +
          `• Local Winner — NASA Space Apps Challenge 2025 (551 global events)\n` +
          `• Presented 3 AI platforms directly to Egyptian Ministers (Health, Youth & Sports, Transport)\n` +
          `• 1st Place — Google DevFest Egypt 2025 (Tabeeby)\n` +
          `• 1st Place — Million Egyptian Programmers 2025 (Al-La'eeb)\n` +
          `• 1st Place — Creativa × TIEC AI Hackathon 2025 (260+ projects)\n` +
          `• Best Social Impact — Egypt AI Conference ITIDA/MCIT (Mawasilati)`
        );
      }
    }

    // 6. Who is Osama / General Bio / Age / Location / Name
    if (matchesAny(['من هو', 'مين', 'تعريف', 'اسامة', 'أسامة', 'الشيمي', 'اسمه', 'موقع', 'بلد', 'مصر', 'قاهرة', 'who is', 'about', 'osama', 'el_shimy', 'shimy', 'where', 'location'])) {
      if (useAr) {
        sections.push(
          `🌟 **من هو المهندس أسامة محمد فتحي (أسامة الشيمي)؟**\n` +
          `• **الصفة المهنية:** ${osamaBrain.identity.titleAr}.\n` +
          `• **العمل الحالي:** ${osamaBrain.identity.currentRoleAr}.\n` +
          `• **المقر والخبرة:** ${osamaBrain.identity.locationAr} · ${osamaBrain.identity.experienceYears}.\n` +
          `• **التميز الأكاديمي:** الأول على الدفعة بامتياز مع مرتبة الشرف (هندسة البرمجيات — جامعة عين شمس 2026)، وماجستير هندسة الروبوتات والذكاء الاصطناعي في معهد ITI.\n` +
          `• **الإنجازات:** فائز محلي في تحدي ناسا 2025، و3 مشاريع عُرضت أمام وزراء مصر، ومطور 20 مستودعاً مفتوح المصدر على GitHub (تشمل لغة Rust و8 حزم مهارات و12 مشروعاً أبرزها OSS_Work).`
        );
      } else {
        sections.push(
          `🌟 **Who is Eng. Osama Mohamed Fathy (Osama El-Shimy)?**\n` +
          `• **Role:** ${osamaBrain.identity.titleEn}.\n` +
          `• **Current Position:** ${osamaBrain.identity.currentRoleEn}.\n` +
          `• **Location & Experience:** ${osamaBrain.identity.locationEn} · 5+ years since 2019.\n` +
          `• **Education:** 1st in class with honors (BSc Software Engineering, Ain Shams University 2026) & MSc in Robotics & AI at ITI.\n` +
          `• **Track Record:** NASA Space Apps 2025 Local Winner, 3 AI platforms presented to Egyptian Ministers, 20 open-source GitHub repositories.`
        );
      }
    }

    // 7. Career & Companies
    if (matchesAny(['خبر', 'عمل', 'شرك', 'وظيف', 'مسير', 'طبالي', 'مراسم', 'غرابلي', 'experience', 'career', 'company', 'tabali', 'gieco', 'marasem', 'work'])) {
      if (useAr) {
        sections.push(
          `🏢 **المسيرة المهنية (2019 – الآن):**\n` +
          `1. **شركة طبالي (Tabali):** مسؤول إدارة أنظمة تكنولوجيا المعلومات (يناير 2026 – الآن).\n` +
          `2. **استشاري تقني مستقل (2025):** مشاريع لمؤسسة ابن خلدون، هيئة الموانئ الأردنية، ومصنع أسمنت مصري خليجي.\n` +
          `3. **شركة الغرابلي GIECO (2021 – 2024):** مدير المكتب الفني لقطاع مشروعات القاهرة (8 مشاريع قومية).\n` +
          `4. **مؤسسة الجملي التعليمية (2022 – 2023):** مدير تطوير تقني ونظم Salesforce ومنصة علّمني.\n` +
          `5. **شركة المراسم الدولية (2019 – 2021):** مهندس IT (4 ترقيات متتالية في سنتين).`
        );
      } else {
        sections.push(
          `🏢 **Professional Career (2019 – Present):**\n` +
          `1. **Tabali Company:** IT System Administrator (Jan 2026 – Present).\n` +
          `2. **Independent Technical Consultant (2025):** Projects across Egypt, Jordan, and the Gulf.\n` +
          `3. **GIECO Integrated Engineering (2021 – 2024):** Head of Technical Office for Cairo Mega-Projects.\n` +
          `4. **El-Gamaly Foundation (2022 – 2023):** Development Manager (Salesforce & Allamni).\n` +
          `5. **El-Marasem International (2019 – 2021):** IT Engineer (4 promotions in 2 years).`
        );
      }
    }

    // 8. Education & Certificates
    if (matchesAny(['تعليم', 'جامع', 'شهاد', 'منح', 'عين شمس', 'iti', 'دراسة', 'ماجستير', 'بكالوريوس', 'education', 'degree', 'cert', 'university'])) {
      const ed = osamaBrain.education;
      sections.push(useAr
        ? `🎓 **التعليم والشهادات المعتمدة:**\n• ${ed.bsc}\n• ${ed.msc}\n• ${ed.fellowships}`
        : `🎓 **Education & Certifications:**\n• BSc Software Engineering — Ain Shams University (2026, 1st in class with honors)\n• MSc Robotics & AI Engineering — ITI (In progress)\n• Fellowships: HICMIS MIS, Canadian Data Analysis Grant, Digital Egypt Python, Armed Forces AI, AUC TOT, ICDL, SQL.`);
    }

    // 9. Contact / Hire / Services / Social Media
    if (matchesAny(['رسال', 'تواصل', 'واتس', 'ايميل', 'بريد', 'هاتف', 'تليفون', 'رقم', 'توظيف', 'استشار', 'خدم', 'فيس', 'لينكد', 'انستا', 'حساب', 'contact', 'whatsapp', 'hire', 'email', 'call', 'phone', 'reach', 'service', 'social', 'facebook', 'linkedin', 'instagram'])) {
      if (useAr) {
        sections.push(
          `🌐 **قنوات التواصل والخدمات:**\n` +
          `المهندس أسامة متاح للاستشارات الهندسية، تطوير أنظمة Rust والذكاء الاصطناعي، وأتمتة المؤسسات:\n` +
          `• 💬 **واتساب / هاتف:** [+20 115 612 4827](https://wa.me/${OSAMA_PHONE})\n` +
          `• ✉️ **البريد:** [${OSAMA_EMAIL}](mailto:${OSAMA_EMAIL})\n` +
          `• 🐙 **GitHub:** [github.com/Osama-SysEng](${GITHUB_PROFILE})\n` +
          `• 💼 **LinkedIn:** [osama-mohamed-57159a410](${LINKEDIN_URL})\n` +
          `• 📘 **Facebook:** [osama.mohamed.95524](${FACEBOOK_URL}) · 📸 **Instagram:** [osama.mohamed.95524](${INSTAGRAM_URL})` +
          generateDispatchCard(query)
        );
      } else {
        sections.push(
          `🌐 **Direct Contact, Services & Verified Profiles:**\n` +
          `Available for Systems & Rust Architecture, AI Agents, and Enterprise Automation:\n` +
          `• 💬 **WhatsApp / Phone:** [+20 115 612 4827](https://wa.me/${OSAMA_PHONE})\n` +
          `• ✉️ **Email:** [${OSAMA_EMAIL}](mailto:${OSAMA_EMAIL})\n` +
          `• 🐙 **GitHub:** [github.com/Osama-SysEng](${GITHUB_PROFILE})\n` +
          `• 💼 **LinkedIn:** [osama-mohamed-57159a410](${LINKEDIN_URL})` +
          generateDispatchCard(query)
        );
      }
    }

    if (sections.length > 0) {
      return sections.join('\n\n---\n\n');
    }

    // 10. Comprehensive Intelligent Fallback for ANY open-ended question
    if (useAr) {
      return `أهلاً بك! أنا **مساعد أسامة الذكي** المطور للإجابة عن أي سؤال يخص **المهندس أسامة محمد فتحي (أسامة الشيمي)**.\n\n` +
             `بخصوص استفسارك: **"${query}"**، إليك نبذة شاملة تغطي ملفه الهندسي:\n` +
             `• 🦀 **الهندسة والبرمجة:** مهندس نظم تكنولوجيا معلومات، **مهندس ومطور في لغة راست (Rust) نفسها**، ومعماري ذكاء اصطناعي وأتمتة بخبرة +5 سنوات.\n` +
             `• 🐙 **إضافات GitHub:** لديه 20 مستودعاً تشمل **8 حزم مهارات هندسية** (AI Core, Backend/Data, DevOps, Security/SEO, Full-Stack/ERP, IoT/3D, Methodology, Operations/Polyglot) و12 مشروعاً أبرزها **OSS_Work**.\n` +
             `• 🏆 **الجوائز:** فائز محلي في **NASA Space Apps 2025**، وعرض 3 ابتكارات أمام وزراء الصحة والرياضة والنقل في مصر.\n` +
             `• 📸 **المؤتمرات:** مشاركات في مؤتمرات الذكاء الاصطناعي، الروبوتات، تكنولوجيا المال (FinTech)، إنترنت الأشياء (IoT)، ومؤتمر **NVIDIA**.\n\n` +
             `يمكنك سؤالي بتفصيل أكثر عن أي نقطة أو مراسلته مباشرة الآن:` +
             generateDispatchCard(query);
    }
    return `Welcome! I am **Osama AI**, ready to answer any question about **Eng. Osama Mohamed Fathy (Osama El-Shimy)**.\n\n` +
           `Regarding **"${query}"**, here is his complete profile summary:\n` +
           `• 🦀 **Engineering Role:** IT Systems Engineer, **Rust Language Engineer & Developer**, and AI & Intelligent Automation Architect (5+ years experience).\n` +
           `• 🐙 **GitHub Additions:** 20 public repositories featuring **8 open-source Skill Packs** and 12 AI/IoT/Enterprise projects led by **OSS_Work**.\n` +
           `• 🏆 **Recognition:** NASA Space Apps 2025 Local Winner & 3 innovations presented to Egyptian Ministers.\n` +
           `• 📸 **Conferences:** AI, Robotics, FinTech, IoT, and NVIDIA GPU/AI Conferences.\n\n` +
           `Ask me anything specific or reach out directly below:` +
           generateDispatchCard(query);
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

    window.renderAssistantChips = function() {
      if (!chipsContainer) return;
      const lang = getActiveLang();
      const chips = lang === 'ar' ? [
        { label: "🦀 لغة راست Rust", query: "أخبرني عن عمل أسامة كمهندس ومطور في لغة راست Rust" },
        { label: "🛠️ مهارات GitHub الـ 8", query: "ما هي حزم المهارات الـ 8 التي أضافها على GitHub؟" },
        { label: "📸 صور المؤتمرات", query: "أخبرني عن مؤتمرات الروبوتات والمال وIoT وNVIDIA" },
        { label: "🚀 فوز ناسا 2025", query: "احكي لي عن الفوز في تحدي ناسا NASA Space Apps 2025" },
        { label: "🏛️ المشاريع الوزارية", query: "ما هي المشاريع الثلاثة المعروضة على وزراء مصر؟" },
        { label: "💬 واتساب أسامة", query: "أريد إرسال رسالة مباشرة لأسامة عبر واتساب" }
      ] : [
        { label: "🦀 Rust Engineering", query: "Tell me about Osama as a Rust Language Engineer and Developer" },
        { label: "🛠️ 8 GitHub Skills", query: "What are the 8 GitHub skill packs he added?" },
        { label: "📸 Conferences", query: "Tell me about his Robotics, FinTech, IoT, and NVIDIA conferences" },
        { label: "🚀 NASA 2025 Win", query: "Tell me about winning NASA Space Apps Challenge 2025" },
        { label: "🏛️ Ministerial Demos", query: "Which 3 projects were presented to Egyptian Ministers?" },
        { label: "💬 WhatsApp Osama", query: "I want to send a WhatsApp message to Eng. Osama" }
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

    function streamResponse(fullText, bubbleEl) {
      const hasHtml = /<(a|button|div)\b/i.test(fullText);
      if (hasHtml) {
        bubbleEl.innerHTML = formatRichText(fullText);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        return;
      }

      let i = 0;
      bubbleEl.textContent = '';
      const step = fullText.length > 350 ? 4 : 2;
      const interval = setInterval(() => {
        bubbleEl.textContent += fullText.slice(i, i + step);
        i += step;
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        if (i >= fullText.length) {
          clearInterval(interval);
          bubbleEl.innerHTML = formatRichText(bubbleEl.textContent);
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
          <span class="text-[11px] text-cyan-300 mr-1">أسامة AI يفكر...</span>
        </div>
      `;
      messagesContainer.appendChild(typingDiv);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      let reply = await callGeminiApi(query);
      if (!reply) {
        reply = composeDynamicResponse(query);
      }

      typingDiv.remove();

      const botMsgDiv = document.createElement('div');
      botMsgDiv.className = "flex justify-start";
      const bubble = document.createElement('div');
      bubble.className = "bg-slate-800 text-slate-100 border border-slate-700 rounded-2xl rounded-bl-none px-4 py-2.5 max-w-[90%] text-xs shadow-md leading-relaxed";
      botMsgDiv.appendChild(bubble);
      messagesContainer.appendChild(botMsgDiv);

      streamResponse(reply, bubble);
    }

    if (sendBtn) sendBtn.addEventListener('click', handleSend);
    if (chatInput) {
      chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSend();
      });
    }
  });
})();
