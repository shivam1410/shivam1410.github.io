/* Full-text search corpus for the ⌘K palette.
   Hand-maintained: when you add a section or an article, add an entry here.
   `text` is what gets searched and snippet-highlighted, so keep it plain prose. */
window.SITE_INDEX = [
  {
    title: 'Summary',
    where: 'readme.md',
    url: '/#summary',
    tags: ['about', 'bio', 'intro', 'gohighlevel'],
    text: 'Software engineer working on backend and platform systems at GoHighLevel — Node.js and TypeScript services, event-driven pipelines, and the operational glue that keeps them honest in production. Outside work I build things that shorten my own feedback loops: an offline-first activity tracker that runs a language model on my phone, and an AI research feed whose entire backend is a nightly cron job that commits static JSON. Bias: boring infrastructure, sharp tooling, and systems you can still reason about at 3am.'
  },
  {
    title: 'Experience — GoHighLevel',
    where: 'experience.log',
    url: '/#experience',
    tags: ['work', 'job', 'role', 'nestjs', 'kubernetes', 'gcp'],
    text: 'Software Engineer at GoHighLevel. Build and operate backend services on a multi-tenant SaaS platform — NestJS and Node.js APIs, async workers, and event-driven pipelines running on GCP and Kubernetes. Work across MongoDB, Firestore, Redis, ClickHouse and Pub/Sub. Invest in structured logging, tracing and dashboards. Review designs and code with a bias toward small reversible changes and tests that assert behaviour.'
  },
  {
    title: 'Activity Hub',
    where: 'projects.json',
    url: '/projects/activity-hub.html',
    tags: ['project', 'android', 'react native', 'expo', 'llm', 'on-device', 'sqlite'],
    text: 'An offline-first Android app that reconstructs my day from signals the phone already emits — notifications, call logs, app usage, geofences, Health Connect — and turns them into reviewable draft activities. Ask it a question in plain English and a 1.5B model running on the phone plans a query, runs SQL against the local database, and answers. Nothing leaves the device. React Native, Expo, SQLite, Android native, llama.cpp, Qwen 2.5, Gemma.'
  },
  {
    title: 'Activity Hub — the WhatsApp call problem',
    where: 'article',
    url: '/projects/activity-hub.html',
    tags: ['notification', 'patch', 'whatsapp', 'android', 'patch-package'],
    text: 'WhatsApp voice calls never appear in Android CallLog because they use the self-managed connection API. The only reliable signal a call ended is the notification being dismissed. A committed patch-package diff fills in the empty onNotificationRemoved stub so dismissal fires a HeadlessJS task, writing a CALL_ENDED row with an exact timestamp. A ranked chain of evidence falls back to timer text, app usage overlap, timestamp difference, then a five-minute default — and the UI says which level it landed on.'
  },
  {
    title: 'Activity Hub — 70 seconds to 7',
    where: 'article',
    url: '/projects/activity-hub.html',
    tags: ['performance', 'llama.cpp', 'litert', 'kleidiai', 'quantisation', 'vulkan', 'benchmark'],
    text: 'Getting on-device inference from about seventy seconds to seven on a Pixel 7a. Q4_0 beats Q4_K_M on ARM but only with the right build flags. KleidiAI needs plus dotprod in the arch flag, not just ON, or ggml silently skips the accelerated kernels. Vulkan on a Mali-G710 is a bandwidth wash rather than a kernel win. The real jump came from swapping runtime and model: LiteRT-LM with Gemma 4 E2B-it on GPU.'
  },
  {
    title: 'Activity Hub — Ask Anything pipeline',
    where: 'article',
    url: '/projects/activity-hub.html',
    tags: ['llm', 'planner', 'sql', 'aidl', 'binder', 'gi-hub'],
    text: 'Natural language questions run in three passes on the phone: a planner that returns JSON choosing a tool and a date range, plain TypeScript that turns the JSON into a parameterised SQL query, and a synthesis pass that turns rows into a sentence. The model never writes SQL. The runtime lives in a separate APK, gi-hub, hosting a single engine lent to consumer apps over a bound AIDL service — one model on disk, one 1.3 GB footprint, one KV cache.'
  },
  {
    title: 'AI Feed',
    where: 'projects.json',
    url: '/projects/ai-feed.html',
    tags: ['project', 'python', 'claude', 'static site', 'github pages', 'rss'],
    text: 'A research reader with no backend and no build step. A 7 PM launchd job pulls seven AI and science sources, has an LLM categorise and score every item, writes JSON and Markdown, and git-pushes. GitHub Pages serves the result; the browser filters client-side. Sources include Nature, DeepMind, Hugging Face daily papers, arXiv cs.LG, Latent Space and Simon Willison.'
  },
  {
    title: 'AI Feed — intelligence at build time',
    where: 'article',
    url: '/projects/ai-feed.html',
    tags: ['architecture', 'llm', 'cron', 'static', 'pipeline'],
    text: 'If your LLM step does not need per-request context, it does not belong in the request path. Push it to a scheduled job, commit the output, and let a CDN serve it. No key in the browser, no latency budget, decisions auditable in git log, and graceful degradation by default — a failed run just means the site serves yesterday.'
  },
  {
    title: 'AI Feed — security decisions',
    where: 'article',
    url: '/projects/ai-feed.html',
    tags: ['security', 'ssrf', 'allowlist', 'notion', 'secrets', 'apps script'],
    text: 'The local dev server proxies feeds by id against an explicit allowlist rather than accepting an arbitrary URL, which would be a textbook SSRF hole. The Save to Notion button posts to a Google Apps Script Web App that holds the integration token in Script Properties, so the credential never reaches the browser. A static site can talk to authenticated services as long as the page holds nothing but an endpoint.'
  },
  {
    title: 'gi-hub — shared on-device inference',
    where: 'projects.json',
    url: '/#projects',
    tags: ['project', 'android', 'kotlin', 'aidl', 'jni', 'llama.cpp'],
    text: 'One Android app that hosts a single LLM runtime and lends it to every other app on the phone over a bound AIDL service — one model on disk, one 1.3 GB RAM footprint, one KV cache, many consumers. Kotlin, AIDL, JNI, llama.cpp and LiteRT-LM.'
  },
  {
    title: 'Skills',
    where: 'skills.yaml',
    url: '/#skills',
    tags: ['stack', 'tech', 'tools'],
    text: 'TypeScript, JavaScript, Node.js, Python, C and C++, Bash. NestJS, Express, REST APIs, microservices, event-driven design, Pub/Sub, multi-tenancy. MongoDB, Firestore, Redis, ClickHouse, PostgreSQL, SQLite, Elasticsearch. Linux, Docker, Kubernetes, GCP, AWS, Jenkins, Terraform, CI/CD. Vue 3, Angular, React Native, Expo, Ionic, HTML and CSS. llama.cpp, GGUF quantisation, grammar-constrained decoding, Claude CLI pipelines, prompt-to-SQL planners.'
  },
  {
    title: 'Writing',
    where: 'writing.md',
    url: '/#writing',
    tags: ['blog', 'posts', 'medium', 'articles'],
    text: 'Write-ups on Activity Hub and AI Feed, plus longer-form posts on Node.js, Linux and whatever broke that week at medium.com/@shivam1410.'
  },
  {
    title: 'Education',
    where: 'education.txt',
    url: '/#education',
    tags: ['degree', 'college', 'university'],
    text: 'B.Tech, Computer Science and Engineering.'
  },
  {
    title: 'Contact',
    where: 'header',
    url: '/#summary',
    tags: ['email', 'linkedin', 'github', 'medium', 'instagram', 'hire', 'reach out'],
    text: 'Email gargshivam482@gmail.com. GitHub github.com/shivam1410. LinkedIn linkedin.com/in/shivam1410. Medium medium.com/@shivam1410. Instagram @shhi_va_m.'
  }
];
