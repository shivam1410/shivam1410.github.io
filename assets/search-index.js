/* Full-text search corpus for the ⌘K palette.
   Hand-maintained: when you add a section or an article, add an entry here.
   `text` is what gets searched and snippet-highlighted, so keep it plain prose. */
window.SITE_INDEX = [
  {
    title: 'Summary',
    where: 'readme.md',
    url: '/#summary',
    tags: ['about', 'bio', 'intro', 'highlevel', 'gohighlevel'],
    text: 'Backend engineer, 5+ years, currently SDE 3 at HighLevel. Most of that time on Node.js systems where the interesting problem was volume: a platform serving around 200k users, a queue pipeline pushing 10 million (1 crore) messages a day into a state government database, a 12.7 million (1.27 crore) record migration that had to keep refreshing itself daily, and infra work that cut server load 70% and cost 30%. Outside work I build things that shorten my own feedback loops. Bias: boring infrastructure, sharp tooling, and systems you can still reason about at 3am.'
  },
  {
    title: 'Experience — HighLevel (SDE 2 → SDE 3)',
    where: 'experience.log',
    url: '/#experience',
    tags: ['work', 'job', 'current', 'nestjs', 'kubernetes', 'gcp', 'highlevel', 'conversations ai', 'actions', 'follow-ups', 'automation'],
    text: 'May 2024 to present, remote from India. Ship features across Conversations AI, Actions and Follow-ups — the automation surfaces customers reach for most on a multi-tenant platform. Build and operate the backend behind them: Node.js and NestJS APIs, async workers, and event-driven pipelines on GCP and Kubernetes. Work across MongoDB, Firestore, Redis, ClickHouse and Pub/Sub. Structured logging, tracing and dashboards. Promoted to SDE 3 in July 2025.'
  },
  {
    title: 'Experience — ConveGenius (Senior Software Engineer)',
    where: 'experience.log',
    url: '/#experience',
    tags: ['work', 'aws', 'sqs', 'ec2', 'lambda', 'sagemaker', 'microservices', 'convegenius'],
    text: 'August 2022 to April 2024, Noida. Designed the platform microservice architecture, reverse-engineering requirements out of a legacy codebase, for a system serving roughly 200,000 users on Node.js and AWS. Built a queue-based pipeline on EC2 and SQS streaming real-time messages into the Gujarat government database at up to 10 million entries per day. Migrated approximately 12.7 million records with an automated daily refresh. Engineered AI-based chatbots on Elastic Beanstalk, Lambda and SageMaker plus a client onboarding credit system.'
  },
  {
    title: 'Experience — FanClash (Software Development Engineer)',
    where: 'experience.log',
    url: '/#experience',
    tags: ['work', 'optimisation', 'clevertap', 'cost', 'fanclash'],
    text: 'March 2022 to July 2022. Database and infrastructure optimisation across critical microservices, cutting server load by more than 70% and infrastructure cost by 30%. Integrated and owned a CleverTap customer lifecycle management service in Node.js that lifted user engagement by over 90%. Built the virtual-currency rewards system used for customer acquisition.'
  },
  {
    title: 'Experience — DLT Labs (Software Development Engineer)',
    where: 'experience.log',
    url: '/#experience',
    tags: ['work', 'angular', 'dash', 'plotly', 'latency', 'dlt labs'],
    text: 'October 2020 to February 2022, Noida. Built an in-house data management tool in Node.js and Angular for creating, monitoring and analysing company metrics. Designed and launched an engineering-metrics monitoring tool on Dash and Plotly. Optimised database infrastructure and code structure for DL asset tracking, reducing latency on critical services by more than 90%.'
  },
  {
    title: 'Tick-Tock (Activity Hub)',
    where: 'projects.json',
    url: '/projects/activity-hub.html',
    tags: ['project', 'android', 'react native', 'expo', 'llm', 'on-device', 'sqlite'],
    text: 'An offline-first Android app that reconstructs my day from signals the phone already emits — notifications, call logs, app usage, geofences, Health Connect — and turns them into reviewable draft activities. Ask it a question in plain English and a language model running on the phone plans a query, runs SQL against the local database, and answers in about 12 seconds. Nothing leaves the device. React Native, Expo, SQLite, Android native, llama.cpp, Qwen 2.5, Gemma.'
  },
  {
    title: 'Tick-Tock (Activity Hub) — the quick-capture widget',
    where: 'article',
    url: '/projects/activity-hub.html',
    tags: ['widget', 'home screen', 'quick capture', 'routing', 'ai', 'classification', 'offline', 'todoist', 'notion', 'toggl'],
    text: 'A home-screen widget with one text field. Type anything and a router decides where it belongs: an activity on the local timeline, a Todoist task, an append to today note and Notion, or starting and stopping a running Toggl timer. Four-tier routing precedence — an explicit target from the widget landing selector, then a text prefix like todo: or cal: or start timer, then on-device AI classification, then deterministic keyword matching as the floor. Only the AI tier needs the model, so a capture can never silently fail because inference was unavailable; the model being missing degrades routing quality, not capture. The resolved destination is shown back rather than applied silently, and stays overridable. Two widget variants: one that asks, one that auto-routes and reports where it went.'
  },
  {
    title: 'Tick-Tock (Activity Hub) — integrations and backup',
    where: 'article',
    url: '/projects/activity-hub.html',
    tags: ['notion', 'todoist', 'toggl', 'google calendar', 'backup', 'drive', 'export', 'transfer', 'offline', 'no backend', 'encryption'],
    text: 'No server, no account, no sync service — SQLite on the phone is the source of truth and the app works fully offline. Confirmed data mirrors out to the tools that already own the job: notes and journal entries to Notion, to-dos to Todoist, activities and time blocks to Toggl, scheduled events to Google Calendar. Each is optional and off until you supply a token, and they are mirrors rather than storage, so nothing is lost if one goes away. Three independent recovery paths: Google Drive appDataFolder (hidden, app-private, with SHA-256 integrity metadata), local rolling copies plus uninstall-proof manual export through the Storage Access Framework, or direct device-to-device transfer over Nearby Connections with QR pairing. Only the API tokens in a backup are encrypted, under a passphrase — AES-256-GCM with a scrypt-derived key — so a forgotten passphrase costs you a few tokens, never your history.'
  },
  {
    title: 'Tick-Tock (Activity Hub) — the WhatsApp call problem',
    where: 'article',
    url: '/projects/activity-hub.html',
    tags: ['notification', 'patch', 'whatsapp', 'android', 'patch-package'],
    text: 'WhatsApp voice calls never appear in Android CallLog because they use the self-managed connection API. The only reliable signal a call ended is the notification being dismissed. A committed patch-package diff fills in the empty onNotificationRemoved stub so dismissal fires a HeadlessJS task, writing a CALL_ENDED row with an exact timestamp. A ranked chain of evidence falls back to timer text, app usage overlap, timestamp difference, then a five-minute default — and the UI says which level it landed on.'
  },
  {
    title: 'gi-hub — 70 seconds to 7',
    where: 'article',
    url: '/projects/gi-hub.html',
    tags: ['performance', 'llama.cpp', 'litert', 'kleidiai', 'quantisation', 'vulkan', 'benchmark', 'q4_0', 'dotprod', 'i8mm', 'mtp'],
    text: 'Getting on-device inference from about seventy seconds to seven on a Pixel 7a, in four phases. Q4_0 beats Q4_K_M on ARM but only with the right build flags — the K-quant formats lack the hand-tuned NEON and sdot kernels. KleidiAI needs plus dotprod in the arch flag, not just ON, or ggml string-matches ARCH_FLAGS and silently skips the accelerated kernel sources. Plus i8mm is a foot-gun on a big.LITTLE Tensor G2. Vulkan on a Mali-G710 is a bandwidth wash rather than a kernel win. Multi-token prediction only wins on GPU, never CPU. The real jump came from swapping runtime and model: LiteRT-LM with Gemma 4 E2B-it on GPU via OpenCL.'
  },
  {
    title: 'Tick-Tock (Activity Hub) — Ask Anything pipeline',
    where: 'article',
    url: '/projects/activity-hub.html',
    tags: ['llm', 'planner', 'sql', 'aidl', 'binder', 'gi-hub', 'latency'],
    text: 'Natural language questions run in three passes on the phone: a planner that returns JSON choosing a tool and a date range, plain TypeScript that turns the JSON into a parameterised SQL query, and a synthesis pass that turns rows into a sentence. The model never writes SQL. Because it pays for a planner pass and a synthesis pass, the round trip is about twelve seconds end to end on a Pixel 7a. The runtime lives in a separate APK, gi-hub, hosting a single engine lent to consumer apps over a bound AIDL service — one model on disk, one 1.3 GB footprint, one KV cache.'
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
    url: '/projects/gi-hub.html',
    tags: ['project', 'android', 'kotlin', 'aidl', 'jni', 'llama.cpp', 'litert'],
    text: 'One Android app that hosts a single LLM runtime and lends it to every other app on the phone over a bound AIDL service — one model on disk, one 1.3 GB RAM footprint, one KV cache, many consumers. Kotlin, AIDL, JNI, llama.cpp and LiteRT-LM. Two consumers bind to it today: Activity Hub and Local Expenses.'
  },
  {
    title: 'gi-hub — what Android resists',
    where: 'article',
    url: '/projects/gi-hub.html',
    tags: ['aidl', 'parcelable', 'binder', 'keystore', 'signature', 'fuse', 'selinux', 'expo prebuild'],
    text: 'LiteRT-LM cannot read /sdcard/Android/data because Android 11+ mounts it over FUSE and native code in a different SELinux context cannot traverse it — so the model is streamed to filesDir on first load. AIDL Parcelables are byte-compatible not source-compatible: fields are positional, so only append, never insert, and bump INTERFACE_VERSION anyway. Cross-app Binder needs a shared signing key because BIND_INFERENCE is protectionLevel signature; debug works by accident via the shared debug keystore. The native module is generated by an Expo config plugin because prebuild --clean wipes the android tree.'
  },
  {
    title: 'gi-hub — design calls',
    where: 'article',
    url: '/projects/gi-hub.html',
    tags: ['engine selection', 'idle unload', 'grammar', 'gbnf', 'cancellation', 'ram'],
    text: 'Engine selection is global, not per-consumer — two engines resident at once would defeat the reason the service exists. Idle-unload is five minutes: 30 seconds makes every foreground cycle pay a cold load, 30 minutes holds RAM through long gaps. Grammars are a hint not a guarantee: llama.cpp enforces GBNF hard, Gemma via LiteRT-LM ignores it, so JSON repair at the orchestrator is the real safety net. stream.cancel over Binder lands on token boundaries, not instantly.'
  },
  {
    title: 'Local Expenses',
    where: 'projects.json',
    url: '/projects/local-expenses.html',
    tags: ['project', 'android', 'expense', 'sms', 'upi', 'gemini nano', 'react native', 'splitwise'],
    text: 'Expense tracking that stops asking you to type. Reads bank SMS and UPI notifications, then uses an on-device model to sort real transactions from marketing spam. Splits bills in exact integer paise so a rupee is never created or lost, and moves everything to a new phone over a QR-paired peer-to-peer channel. React Native, Expo, SQLite, Gemini Nano, Nearby Connections. Recurring transactions, budgets, shared lists, Google Sheets sync.'
  },
  {
    title: 'Local Expenses — two engines behind one interface',
    where: 'article',
    url: '/projects/local-expenses.html',
    tags: ['gemini nano', 'ml kit', 'aicore', 'llmengine', 'fallback', 'promotion classifier', 'grammar'],
    text: 'The orchestrators talk to a single LlmEngine interface with two implementations: Gemini Nano via the ML Kit GenAI Prompt API on capable Pixel devices, and the gi-hub bound service as the widest-supported fallback. getActiveEngine resolves the preference to something that actually works and falls back transparently. The promotion classifier labels an extracted message transaction or promotion, constrained by a grammar whose entire output space is two JSON objects — because Indian bank SMS is roughly four parts marketing to one part real transaction.'
  },
  {
    title: 'Local Expenses — money and pairing',
    where: 'article',
    url: '/projects/local-expenses.html',
    tags: ['split math', 'paise', 'integer', 'rounding', 'nearby connections', 'qr', 'security', 'settlement'],
    text: 'All exact arithmetic happens in integer minor units — paise — and converts to rupees only at the boundary, so splitting can never create or destroy a paisa. Four split modes: equal, exact, percent, shares. The module has no database or React Native dependency so the money logic is unit-testable in isolation. Transfer runs over Nearby Connections, which exposes only a text channel, so the payload is gzipped, base64-encoded and chunked with acknowledgement backpressure. Encryption is not authorisation: the receiver shows a QR with a session and a secret, so only a device that saw the screen can push or pull.'
  },
  {
    title: 'Sketch Seed',
    where: 'projects.json',
    url: '/projects/sketch-seed.html',
    tags: ['project', 'android', 'kotlin', 'compose', 'habit', 'drawing', 'sketch', 'gemini nano', 'material 3', 'open source', 'sketchseed', 'github'],
    text: 'A 100-day drawing habit app for Android that never asks what you want to draw, because deciding is the part that kills the habit. One prompt a day, revealed only when you open the app. Day 1 is the day you install, recorded per install on first launch, so whoever starts and whenever they start begins at Apple — no server, no accounts, no sync. Kotlin, Jetpack Compose, Material 3, DataStore, Gemini Nano. Prompts ramp from Apple to Self Portrait ordered by skill rather than subject. Open source at github.com/shivam1410/sketchseed, tagged v1.0 — clone it, change prompts.json, and you have your own hundred days of something else.'
  },
  {
    title: 'Sketch Seed — three counters that are not the same',
    where: 'article',
    url: '/projects/sketch-seed.html',
    tags: ['streak', 'habit design', 'progress', 'missed day', 'joining late', 'anchor', 'reset'],
    text: 'Calendar day, completed count and streak are kept strictly separate. A missed day kills the streak permanently but costs you nothing else — the prompt stays open and can be drawn later, and finishing it does not resurrect the streak because you genuinely did not draw that day. Having drawn yesterday but not yet today still counts as alive; the streak only dies once a full calendar day passes empty. Extra sketches are deliberately inert — they never count toward the hundred, never move the streak, never unlock the next day. The scheduling design I got wrong first: anchoring day 1 to a startDate baked into the pack meant a late installer opened on day 60 and never met the beginner ramp, so day 1 is now recorded per install on first launch. The prompt order is shared, the schedule is not. The anchor is only written when nothing has been drawn, reset re-anchors it to today, and backup archives carry the start date they were numbered against so a restored day 40 does not reappear as day 3.'
  },
  {
    title: 'Sketch Seed — permissions, AI and backup',
    where: 'article',
    url: '/projects/sketch-seed.html',
    tags: ['camera permission', 'fileprovider', 'auto backup', 'drive', 'appdatafolder', 'workmanager', 'gemini nano', 'timeout'],
    text: 'Camera capture stays permission-free specifically because the app declares no CAMERA permission — the platform only demands the grant for ACTION_IMAGE_CAPTURE once an app declares it. Gemini Nano writes an optional one-line drawing tip and is treated as garnish: every stage timeout-bounded, the UI distinguishes downloading the model from running inference rather than showing an unqualified spinner, every failure resolves to no tip. Backup outgrew Android Auto Backup because of its 25 MB per-app cap, so it moved to Google Drive appDataFolder with a hand-written REST client rather than pulling in google-api-services-drive for four calls. The periodic worker must never show UI: if consent is missing it gives up quietly rather than throwing a sign-in sheet at you.'
  },
  {
    title: 'Tick-Tock for Mac',
    where: 'projects.json',
    url: '/projects/tick-tock-mac.html',
    tags: ['project', 'macos', 'mac', 'swift', 'swiftpm', 'appkit', 'coreaudio', 'eventkit', 'menu bar', 'calendar', 'meetings', 'microphone', 'privacy'],
    text: 'A macOS menu-bar app that records the meetings you actually attended onto your calendar, by watching which application is holding the microphone. It never records audio and never asks for microphone permission — detection reads a CoreAudio property listing which processes hold the mic, so there is no capture code, no NSMicrophoneUsageDescription and no transcription. Swift 6 on SwiftPM with AppKit, CoreAudio and EventKit, requiring macOS 14.4 because per-application microphone attribution needs CoreAudio process objects. Shows the day as 96 quarter-hour rows: activity blocks, detected meetings and your own calendar events side by side. Currently v0.5.0 and in daily use.'
  },
  {
    title: 'Tick-Tock for Mac — a pure session engine and 437 tests in a second',
    where: 'article',
    url: '/projects/tick-tock-mac.html',
    tags: ['adr', 'pure function', 'testing', 'swift testing', 'thresholds', 'debounce', 'merge gap', 'allowlist', 'electron', 'bundle id'],
    text: 'Microphone detection was about 200 lines against a well-behaved CoreAudio API. The hard part is deciding which microphone activity constitutes a meeting, which is entirely timing logic: a mute toggle must not split a call in two, a two-second grab must not reach the calendar, two back-to-back calls must not merge, a dictation burst must not corrupt the call it interleaves with, a clock moving backwards must not end an event before it begins. So SessionEngine is a pure value type — inputs are immutable snapshots carrying their own timestamp, no I/O, no system clock, completion by an explicit flushExpired call rather than an internal timer. The enforcement mechanism is one dependency edge in Package.swift: SessionEngine depends on Support and nothing else, so reaching for the clock is a compile error rather than a review comment. An injected clock protocol was rejected as a partial measure that leaves the door open to acquiring I/O later. The result is 437 tests in 100 suites running in about a second over synthetic timelines that would take hours to live through. Two thresholds were changed by real use: minimum duration 120 to 60 seconds after three genuine Meet calls of 90, 95 and 115 seconds were discarded as not meetings, and merge gap 180 to 15 seconds after a 180-second window merged two consecutive Slack huddles with different people into one 71-minute event — recording two conversations as one is worse than recording one call as two. Meetings are a closed allowlist of Slack, Zoom, Teams and Google Meet rather than a heuristic, so dictation tools are excluded by never having been included, and the engine holds no global microphone-is-busy state, which makes dictation-during-a-call correct by construction. Matching is on bundle ID prefixes because Electron and Chromium apps hold the mic from a renderer or helper process, not the main one. Unlisted mic use is journalled so an allowlist gap is visible rather than silent.'
  },
  {
    title: 'Tick-Tock for Mac — no name is better than a wrong name',
    where: 'article',
    url: '/projects/tick-tock-mac.html',
    tags: ['calendar matching', 'attendees', 'slack huddle', 'accessibility', 'window title', 'rounding', 'quarter hour', 'idempotency', 'discard'],
    text: 'Naming a detected call after who it was with has two routes. Slack titles its huddle window Huddle: @Someone, so reading the window title through Accessibility turns an ad-hoc huddle into a named event; every other conferencing app exposes no useful window title, so the name comes from the matching calendar invite instead. Plain time-overlap matching is actively harmful and is the easy thing to write: measured on a real calendar, every single recorded session overlapped a day-spanning room booking with ten attendees on it, and several overlapped a personal Lunch block, so naive matching would have labelled every call with the same ten people. The matcher rejects candidates rather than ranking them loosely — no all-day events, none without attendees, none longer than four hours, none the user is not a participant in — and requires the call to start within 15 minutes of the invite, because start time is the strong signal and duration is a weak one. The attendee list excludes you, which is what makes a one-to-one identifiable by the other person name. With no confident match the event stays unnamed. Times round to the nearest quarter hour rather than outward, since always expanding would inflate every meeting by up to half an hour, and rounding is anchored to the containing hour in the local calendar rather than epoch seconds because a zone offset by 5:53 would otherwise round to times no clock shows. A call too short for a quarter collapses to a single point and cannot be saved, so the sheet offers Discard instead — which deletes the event but keeps the journal record marked discarded, because the microphone genuinely was held and what was rejected was the meeting being reported. The append-only journal is written before the calendar so a session is never written twice, and the app never modifies or deletes an event it did not create.'
  },
  {
    title: 'Tick-Tock for Mac — the line the activity timeline does not cross',
    where: 'article',
    url: '/projects/tick-tock-mac.html',
    tags: ['privacy', 'surveillance', 'idle', 'screen lock', 'bundle identifier', 'rename', 'code signing', 'gatekeeper', 'permissions', 'install', 'open anyway', 'notarisation', 'notarization', 'apple silicon', 'arm64', 'spctl', 'dmg'],
    text: 'Installing it: the app is signed with a self-signed certificate created on my own machine and has never been notarised, because notarisation requires the paid Apple Developer Program — so spctl reports rejected, the authority is Mac Activity Hub Dev, there is no team identifier and no stapled ticket, while codesign still reports valid on disk and satisfies its Designated Requirement. That intact signature is why you get the ordinary cannot-verify-the-developer block, which has an Open Anyway button, rather than Tick-Tock is damaged and cannot be opened, which is what a broken signature produces and has no button. The order matters and every set of instructions gets it wrong: the Open Anyway button is created by the blocked launch rather than being a standing setting, so looking in System Settings first finds nothing. Let it be refused, click Done rather than Move to Trash, then System Settings, Privacy and Security, and the Security section at the bottom now offers Open Anyway. Once per Mac and again per new version. On macOS 15 and later that is the only route, because Control-clicking an app and choosing Open was removed. Managed work Macs can have the option removed by MDM policy, so build from source there — a locally compiled app was never quarantined. Two hard requirements: Apple Silicon, since the build ships a single arm64 slice and Rosetta cannot help because it translates Intel to Apple Silicon and not the reverse, and macOS 14.4. The Intel case fails silently rather than explaining itself. The 15-minute app-usage blocks render only in the app own window and are deliberately never written to a calendar. Dozens of events a day would bury the real meetings, but more than that a minute-by-minute record of what you used is a materially different privacy proposition from you were in a call. There is no export path. A locked screen or running screen saver counts as idle rather than as the app that happened to be open, so a Mac left alone overnight does not report hours of activity. Slot durations are derived from sample density rather than assumed. A meeting covers no more grid than it lasted, so a 3-minute call is not drawn as half an hour. There is no history from before install, because macOS exposes no record of which app was frontmost in the past. The app was renamed from Mac Activity Hub, but the bundle identifier com.shivam.macactivityhub and the Application Support directory kept the old name deliberately: macOS keys Calendar, Accessibility and Automation grants to the bundle ID, along with UserDefaults, so changing it means re-granting every permission and losing every setting. Permissions are also tied to an app code signature, and ad-hoc signing produces a new signature on every build, so a self-signed certificate trusted for code signing only exists purely so that recompiling does not silently drop your grants. Declining is never a dead end: macOS prompts for Calendar exactly once and never again, so a Permissions tab with a button to the exact Privacy and Security pane is the only way back, and Accessibility cannot be granted by any dialog at all, only by a redirect to System Settings.'
  },
  {
    title: 'Earlier open-source work',
    where: 'projects.json',
    url: '/#projects',
    tags: ['oss', 'github', 'ionic', 'oauth', 'chrome extension', 'books'],
    text: 'books — an open PDF database and my most-starred repo at 151 stars. oneNotesApis — migrating Google Keep into OneNote over Microsoft OAuth 2.0, Node.js only. Vedan — a PDF manager built from scratch in Ionic with dark mode. chrome-extension-bugger — surfaces labels and assignees on any GitHub repository issues page. avataaars-generator-angular — an Angular port of fangpenlin generator, 20 stars. ssshell — a Linux shell written in C. GitHub Issue Dashboard on Google Apps Script and Sheets.'
  },
  {
    title: 'Skills',
    where: 'skills.yaml',
    url: '/#skills',
    tags: ['stack', 'tech', 'tools'],
    text: 'JavaScript, TypeScript, Node.js, Python, C and C++, Bash. NestJS, Express, REST APIs, microservices, event-driven design, Pub/Sub, multi-tenancy. MongoDB, Firestore, DynamoDB, Redis, ClickHouse, PostgreSQL, SQLite, Elasticsearch. AWS: Lambda, EC2, SQS, Elastic Beanstalk, SageMaker. Linux, Docker, Kubernetes, GCP, Jenkins, Ansible, Terraform, CI/CD, Artillery. Angular, Vue 3, Ionic, React Native, Expo, Dash and Plotly. llama.cpp, GGUF quantisation, grammar-constrained decoding, Claude CLI pipelines, prompt-to-SQL planners.'
  },
  {
    title: 'Writing — Medium and FAUN',
    where: 'writing.md',
    url: '/#writing',
    tags: ['blog', 'posts', 'medium', 'faun', 'articles', 'docker', 'ansible', 'oauth', 'jenkins', 'linux'],
    text: 'Nine published posts. A friendly introduction to Dockerfile and Docker-compose. Something about Linux — kernel, shell, terminal. Starting with Ansible. Starting with Docker-CLI. Starting with Docker. OAuth 2.0 to access Microsoft APIs — the OneNote migration. OAuth 2.0 to access Google APIs. Host Angular App for Free, in FAUN. Setting up JENKINS, in FAUN. Plus the Activity Hub and AI Feed write-ups on this site.'
  },
  {
    title: 'Education',
    where: 'education.txt',
    url: '/#education',
    tags: ['degree', 'college', 'university', 'akgec', 'leetcode'],
    text: 'B.Tech in Computer Science and Engineering, 7.4 out of 10, from Ajay Kumar Garg Engineering College, 2016 to 2020. Also 120+ problems solved on LeetCode, 9 published articles on Medium and FAUN, and 31 public repos on GitHub.'
  },
  {
    title: 'Tick-Tock — Privacy Policy',
    where: 'legal',
    url: '/tick-tock/privacy/',
    tags: ['privacy', 'policy', 'tick-tock', 'activity hub', 'android', 'play store', 'permissions', 'data', 'gdpr'],
    text: 'Privacy policy for Tick-Tock, the Android activity, notes and time-tracking app. Everything you log is stored locally on your device in an on-device database. The developer operates no server and never receives your data. Data leaves the phone only when you enable an optional integration — Google Drive backups, OpenAI voice transcription, Notion, Todoist, Toggl Track — and then under your own account or API key. Covers permissions, backups and encryption, retention and deletion, and contact.'
  },
  {
    title: 'Contact',
    where: 'header',
    url: '/#summary',
    tags: ['email', 'linkedin', 'github', 'medium', 'instagram', 'hire', 'reach out'],
    text: 'Email gargshivam482@gmail.com. GitHub github.com/shivam1410. LinkedIn linkedin.com/in/shivam1410. Medium medium.com/@shivam1410. Instagram @shhi_va_m.'
  }
];
