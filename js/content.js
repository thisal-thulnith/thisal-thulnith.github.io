// Everything personal on the site lives in this one file.
// Edit text here; the page and the terminal both read from it.

export const site = {
  name: "Thisal Thulnith",
  first: "Thisal",
  last: "Thulnith",
  role: "AI & Product Engineer",
  location: "Sri Lanka",
  timezone: "Asia/Colombo",
  status: "Available for work",

  // The opening screen.
  // The brand line. It is the band of large type after the tour: one sentence to a row.
  eyebrow: "Curious mind. Intelligent products.",
  title: ["Turning ambitious", "ideas into things", "that think."],
  hook: "AI & Product Engineer. I build AI systems and robotics that solve real problems.",
  // Two numbers of proof. They show on the opening screen, on the last branch of the project tree and by
  // the contact button. Keep them true.
  proofs: [
    { value: "10+", label: "products shipped in the real world" },
    { value: "10,000+", label: "people use what I've built" },
  ],
  // The button that asks for work.
  hire: { cta: "Work with me", href: "contact.html" },
  // How many projects the home page shows on its tree. Every project is on the work page.
  homeProjects: 4,
  // The last branch of the home page's tree leads to the work page.
  nextBranch: { kicker: "More work", title: "See it all.", text: "These are four of the products I've shipped. The work page has every one, with its case study.", cta: "See all work", href: "work.html" },
  // The contact page: its opening words, and the choices in "What is it about?".
  contactPage: {
    label: "Work with me",
    title: "Got a “what if?” Let's make it work.",
    text: "Tell me what you want to build, or the role you have in mind. I read every message myself.",
    reasons: ["A product to build", "A role on your team", "Something else"],
  },
  // The work page: its opening words, and the offer at the end of its path.
  workPage: {
    label: "All work",
    title: "Everything I've shipped.",
    text: "Products I designed, built and put in front of real people. Scroll to walk the path.",
    end: { kicker: "The next one", title: "Yours?", text: "Bring the idea. I'll take it from “what if?” to something people use." },
  },
  // The three things I do. They are the links at the bottom of the opening screen and the three sections after it.
  // The three fields, shown as one small line under the button on the opening screen.
  fields: ["AI systems", "Digital products", "Robotics"],
  pillars: [
    { title: "Systems that think", sub: "AI/ML systems" },
    { title: "Machines that move", sub: "Robotics" },
    { title: "Solutions that matter", sub: "Real-world problems" },
  ],
  // Save your photo as assets/portrait.jpg and it fills the frame on the opening screen.
  portrait: "assets/portrait.webp",
  portraitAlt: "Professional black and white portrait of Thisal Thulnith seated with hands resting on his lap",

  // The person behind the products.
  about: {
    label: "The person behind the products",
    title: "Always curious. Always building.",
    short: "I take complex ideas and make them useful in the real world.",
    lead: "I'm Thisal, an AI and product engineer from Sri Lanka. I like taking a complex idea and making it useful in the real world.",
    body: [
      "My work brings together AI, software engineering, and a product mindset. Alongside my work at CodeGen International, I build and explore intelligent systems, from conversational agents and market analytics to robotics.",
      "I'm most interested in the space between \u201cwhat if?\u201d and \u201cit works.\u201d",
    ],
    tags: ["Agentic AI", "Full-stack development", "Product engineering", "Robotics"],
  },

  // Currently exploring.
  exploring: {
    label: "Currently exploring",
    title: "Intelligence. Outside the screen.",
    text: "Experimenting at the intersection of AI and robotics, from autonomous drones to systems that understand the world around them.",
    cta: "Talk about an idea",
  },

  // The dark window after the About text. The points spell `from`, scatter, and settle as `to`;
  // `lead` is the line written above them.
  think: { label: "How I think", lead: "I'm most interested in the space between", from: "what if?", to: "it works." },

  availability: "Open to relocation worldwide. Remote-friendly. Available now.",
  email: "hello@thisalthulnith.com",
  links: {
    github: "https://github.com/thisal-thulnith",
    linkedin: "https://www.linkedin.com/in/thisal-thulnith",
  },
};

// Projects. To add one, copy a block and change the text.
// To show a real screenshot for a project, save it in assets/projects/ and add a line to its block,
// for example:  image: "assets/projects/stocknetwork.jpg",
// Without an image the site draws a diagram of the project's `flow` steps.
// `art` picks the animated cover: chart, chat, wave, calendar, devices or docs.
// `color` is the cover's background. The covers are drawn for these three: ink #0E0F11, orange #FF4F1A and sand #E6E1D4.
// `ink` is "light" on a dark cover and "dark" on a light one.
export const projects = [
  {
    id: "stocknetwork",
    title: "StockNetwork",
    short: "An AI stock assistant for the Colombo Stock Exchange",
    kind: "AI agent platform",
    status: "Live",
    role: "AI agent architect and build",
    art: "chart",
    color: "#0E0F11",
    ink: "light",
    metric: { value: "500+", label: "active users" },
    summary:
      "A live Colombo Stock Exchange platform with more than 500 users. I designed and built its AI assistant, an agent with 33 tools that streams its answers, and worked on the backend behind it.",
    built: [
      "Designed and built the assistant: a LangGraph ReAct agent with 33 tools that streams each answer, and every tool it uses, over server-sent events.",
      "Rewrote the first version, a planner that ran up to eight specialist agents in parallel, as one streaming agent with fewer model hops.",
      "Tested it with about 189 unit tests, a 22-scenario live check and a 100-question tool quiz.",
      "Shipped a GitHub Actions pipeline that builds the agent's Docker image and deploys it to AWS EC2.",
      "Supported Groq's Llama 3.3 70B and OpenAI's GPT-4o behind one interface, chosen by configuration.",
      "Worked on the FastAPI, SQLAlchemy, PostgreSQL and Redis backend, which loads the exchange's figures every weekday after the close.",
    ],
    flow: ["Investor question", "Sign-in check", "Agent, 33 tools", "Market-data API", "Streamed answer"],
    stack: ["Python", "FastAPI", "LangGraph", "LangChain", "GPT-4o", "Llama 3.3 70B on Groq", "Server-sent events", "Firebase Auth", "SQLAlchemy", "PostgreSQL", "Redis", "APScheduler", "Docker", "AWS EC2", "GitHub Actions"],
    tech: {
      overview: "The assistant inside StockNetwork is a LangGraph ReAct agent with 33 tools. It answers investor questions by calling the platform's own REST API with the user's token, and streams the answer, along with each tool it uses, over server-sent events from a FastAPI service. Behind it, a FastAPI, PostgreSQL and Redis backend loads Colombo Stock Exchange figures every weekday after the close.",
      specs: [
        ["Agent tools", "33"],
        ["Models", "Llama 3.3 70B on Groq, or GPT-4o"],
        ["Market API", "206 endpoints, cached in Redis"],
        ["Data load", "Weekdays at 16:00, Colombo time"],
        ["Agent limits", "16 steps and 90 s per answer"],
        ["Agent tests", "About 189 unit tests"],
        ["Live checks", "22 scenarios (19 passed), 100-question tool quiz (74 passed)"],
        ["Users", "500+"],
      ],
      architecture: [
        { name: "Sign-in check", text: "Every chat request carries a Firebase ID token, which is checked before the agent runs." },
        { name: "Streaming chat API", text: "FastAPI streams the answer as it is written, with tool-start and tool-end events, so the app can show what the agent is doing." },
        { name: "ReAct agent", text: "A LangGraph agent chooses from 33 tools in a loop, capped at 16 steps and 90 seconds, with memory kept per conversation." },
        { name: "Tool layer", text: "Tools call the platform's REST API through a pooled HTTP session, with one retry on gateway errors and a short in-memory cache, passing the user's own token." },
        { name: "Market-data API", text: "206 FastAPI endpoints for companies, prices, financials, dividends, portfolios and watchlists, cached in Redis." },
        { name: "Daily ingestion", text: "A scheduled job loads the exchange's daily and sector figures every weekday after the close and upserts them into PostgreSQL." },
      ],
      decisions: [
        { title: "From eight agents to one streaming agent", text: "The first version had a model pick from eight specialist agents, ran them in parallel and merged their answers. The rewrite uses one ReAct agent that streams, cutting the model hops between a question and the first word of the answer." },
        { title: "Call the API, not the database", text: "Tools go through the same REST API as the app, with the user's token, so portfolio and watchlist actions respect that user's access." },
        { title: "Two providers behind one interface", text: "Groq's Llama 3.3 70B and OpenAI's GPT-4o sit behind LangChain's chat-model interface and are chosen by configuration, with parallel tool calls turned off for Groq." },
      ],
      challenges: [
        { problem: "A slow data server could leave a chat hanging.", solution: "Each answer is capped at 90 seconds with a clear fallback message, and gateway errors are retried once." },
        { problem: "Several model hops made the first version slow to start answering.", solution: "Rewritten as a single agent that streams its answer while it works." },
      ],
    },
    link: { label: "stocknetwork.net", url: "https://stocknetwork.net" },
  },
  {
    id: "zorum",
    title: "Zorum AI",
    short: "A multi-tenant WhatsApp commerce platform run by AI agents",
    kind: "Conversational commerce",
    status: "In production",
    role: "Agent platform build",
    art: "chat",
    color: "#FF4F1A",
    ink: "dark",
    metric: { value: "4", label: "languages the agents reply in: Sinhala, Tamil, English and Singlish" },
    summary:
      "AI agents that handle customers, orders and payments end to end on WhatsApp, for many businesses on one multi-tenant platform.",
    built: [
      "Built multilingual agents for Sinhala, Tamil, English and Singlish that detect the customer's language on their own.",
      "Built hybrid product search that merges keyword and pgvector results, so the agent only offers products that really match.",
      "Automated orders end to end: cart, signed payment links and receipt upload for the owner to confirm.",
      "Shipped appointment booking with staff assignment, reminders and loyalty tracking.",
      "Built 11 modules on a multi-tenant architecture across self-serve and enterprise tiers.",
      "Added voice: customers can call on WhatsApp and talk to the agent through a Pipecat pipeline on OpenAI Realtime.",
    ],
    flow: ["WhatsApp message", "Language detection", "Agent", "Orders, bookings, payments", "Reply"],
    stack: ["Python", "FastAPI", "LangGraph", "GPT-4o", "PostgreSQL", "pgvector", "Redis", "Pipecat", "OpenAI Realtime", "WhatsApp Business API", "Next.js", "Docker", "nginx"],
    tech: {
      overview: "Four services behind nginx: a FastAPI backend that owns webhooks, database writes and sending; a stateless FastAPI agent running a LangGraph ReAct loop on GPT-4o; a Pipecat voice service; and a Next.js dashboard. Data lives in PostgreSQL with pgvector, and Redis pub/sub pushes every new message to the dashboard as it arrives.",
      specs: [
        ["Services", "Backend, agent, voice and dashboard"],
        ["Database", "PostgreSQL 16 with pgvector, 71 tables"],
        ["Backend", "33 routers, 62 migrations"],
        ["Agent", "GPT-4o, about 25 tools, 24-message memory"],
        ["Modules", "11, switched on per business"],
        ["Channels", "WhatsApp, Messenger, Instagram, Telegram, SMS, web, voice"],
        ["Languages", "English, Sinhala, Tamil, Singlish"],
      ],
      architecture: [
        { name: "Webhook ingress", text: "Each incoming message is checked with HMAC-SHA256 against the business's own app secret, matched to its tenant, and dropped if it is a duplicate." },
        { name: "Backend pipeline", text: "The backend saves the message, publishes it to Redis, transcribes or describes any media, checks human takeover and plan limits, then calls the agent." },
        { name: "Sales-coach pass", text: "A structured first pass reads the conversation and returns the customer's language, mood and stage, so the reply fits the moment." },
        { name: "ReAct agent", text: "GPT-4o works through about 25 tools, only those for the modules the business has switched on, with the last 24 messages as memory." },
        { name: "Hybrid product search", text: "Keyword and pgvector results are merged with Reciprocal Rank Fusion, with a similarity floor so weak matches are never offered." },
        { name: "Voice and live dashboard", text: "WhatsApp calls run through a Pipecat pipeline on OpenAI Realtime, and every conversation streams to the owner's dashboard over a WebSocket." },
      ],
      decisions: [
        { title: "Split the agent from the backend", text: "Slow model turns cannot block logins or the inbox, the stateless agent scales on its own, and only the backend writes messages, which ended a double-save bug." },
        { title: "Tools follow the modules", text: "A tool for a module the business has not enabled is never given to the model, and the tenant ID is added in code, out of the model's sight." },
        { title: "Shared-schema multi-tenancy", text: "Every table carries a customer ID: cheap to run for many small businesses, with row-level security planned as a second guard." },
        { title: "Keep critical logic in code", text: "Product lookup runs before the model and pricing is one shared module, so prices and stock never depend on what the model says." },
      ],
      challenges: [
        { problem: "Sinhala voice notes came back transcribed in the wrong script.", solution: "Audio is converted with ffmpeg and passed to an audio-capable model that returns native Sinhala script plus an English version; wrong-script output is thrown away." },
        { problem: "Usage counters lost counts when messages arrived at the same moment.", solution: "Replaced with a single atomic SQL upsert." },
        { problem: "Live dashboard connections held on to database connections and drained the pool.", solution: "Each socket now opens a short session for its sign-in check only." },
      ],
    },
    link: { label: "zorumai.com", url: "https://zorumai.com" },
  },
  {
    id: "confluence",
    title: "ConfluenceAI",
    short: "A daily machine-learning trade signal for crypto futures, explained and tracked live",
    kind: "ML trade signals",
    status: "Paper trading",
    role: "Modelling and build",
    art: "chart",
    color: "#0E0F11",
    ink: "light",
    metric: { value: "+0.08R", label: "a trade over 678 out-of-sample trades, against \u22120.06R for random picks" },
    summary:
      "A daily machine-learning trade signal for Binance futures. Every pick comes with its reasons, and every call is tracked live to the close. Paper trading only.",
    built: [
      "Trained 18 LightGBM models on a survivorship-free panel of 591 Binance coins (about 295,000 liquid coin-days), with TreeSHAP reasons for each pick.",
      "Walk-forward tested: +0.08R a trade over 678 out-of-sample trades, against \u22120.06R for random picks.",
      "Built nine on-demand research leads with 23 specialists, and a rule-based pre-trade risk check.",
      "Wrote 450 automated tests, including ones that change future candles and prove no past feature moves.",
    ],
    flow: ["591-coin data panel", "98 causal features", "18 LightGBM models", "TreeSHAP reasons", "Daily signal"],
    stack: ["Python", "LightGBM", "scikit-learn", "pandas", "FastAPI", "SQLAlchemy", "LangGraph", "OpenAI", "Anthropic", "Next.js", "Binance data"],
    tech: {
      overview: "Every day, 18 LightGBM regressors predict the realised return, after fees, of every trade plan on every liquid Binance coin. A decision rule picks the coin whose predicted return stands out most against the other coins that day, and LightGBM's built-in TreeSHAP turns the pick into plain reasons. Each signal is then graded live until it closes. Paper trading only.",
      specs: [
        ["Data", "591 coins, 2017–2026, delisted ones included"],
        ["Training rows", "About 295,000 liquid coin-days"],
        ["Features", "98 causal features plus chart patterns"],
        ["Trade plans", "Long or short, 3 stops × 3 targets, up to 14 days"],
        ["Models", "18 LightGBM regressors, 300 trees each"],
        ["Validation", "Walk-forward by year, 15-day purge"],
        ["Unseen years", "+0.080R a trade over 678 trades, 2025–26"],
        ["Tests", "450 automated tests"],
      ],
      architecture: [
        { name: "Survivorship-free data", text: "Daily Binance candles and futures funding from the public archive, with delisted coins kept in and relistings split into separate episodes." },
        { name: "Feature builder", text: "98 causal features (factors, 21 indicators raw and ranked within the day, Bitcoin and market breadth) plus learned chart-pattern features from the nearest past shapes and k-means clusters." },
        { name: "18 plan models", text: "One LightGBM regressor per trade plan predicts what that plan would earn after fees, retrained walk-forward year by year." },
        { name: "Decision layer", text: "A plan's edge is its predicted return minus its median on the other coins that day. The top coin wins, and very volatile coins (ATR above 25% of price) are never picked." },
        { name: "Explain and grade", text: "TreeSHAP contributions are summed by concept into reasons a person can read, and every signal is checked each minute against hourly candles for stop, target or run-away." },
        { name: "Agents and risk check", text: "Nine research leads and 23 specialists run only when asked, and a rule-based pre-trade check answers Looks fine, Careful or Not recommended." },
      ],
      decisions: [
        { title: "Predict what a trade pays, not up or down", text: "Each model predicts the realised return of one plan, so trades are ranked on what they would actually earn after fees rather than on a direction guess." },
        { title: "One model, not a vote", text: "Indicators share the same trend information, so voting systems count it twice. One model learns how the inputs interact instead." },
        { title: "Choose rules on old years only", text: "Only eight decision rules were tried, all chosen on 2020–24. The rule was kept even when another did better on 2025–26, because switching would mean choosing on the test years." },
        { title: "Score the AI agents going forward", text: "A language model has already read the history, so it cannot be backtested honestly. The agents are scored on new signals under a rule written in advance: after 30 signals they earn a veto only if listening to them adds at least +0.15R." },
      ],
      challenges: [
        { problem: "Labels look 14 days ahead, so information from the future could leak into training.", solution: "Walk-forward splits leave a 15-day gap, and tests change future candles and check that no past feature moves." },
        { problem: "With many ideas tried, a lucky rule can look like a real edge.", solution: "Few rules, a strict selection and holdout split, and a bootstrap that resamples whole weeks. Ideas that only won in-sample, such as a meta-labeling filter, were dropped." },
        { problem: "A daily candle can touch both the stop and the target, with no way to tell which came first.", solution: "Those days are counted as a stop, so the results are never flattered." },
      ],
    },
    link: { label: "GitHub", url: "https://github.com/thisal-thulnith/trading_platform" },
  },
  {
    id: "symular",
    title: "SymularAI Sales Pipeline",
    short: "Finds leads, runs AI outreach and tracks every deal to the sale",
    kind: "AI outreach & CRM",
    status: "Internal tool",
    role: "Build and integration",
    art: "devices",
    color: "#E6E1D4",
    ink: "dark",
    metric: { value: "15 min", label: "between autopilot runs that move leads from discovery to outreach" },
    summary:
      "Finds leads, runs AI outreach on email, WhatsApp and LinkedIn, and tracks every deal to the sale. The AI drafts each reply; a person approves it before it goes.",
    built: [
      "Joined two open-source projects, a Next.js CRM and a Python lead engine, into one multi-tenant product.",
      "Autopilot runs every 15 minutes to move leads through discovery, scoring and outreach; AI drafts every reply and a person sends it.",
      "Added sending safety: verified emails only, warm-only WhatsApp, and mailboxes that pause themselves when bounces rise.",
      "Made sends safe after a crash: each step is claimed in the database before the provider is called, so nothing goes twice.",
    ],
    flow: ["Map discovery", "Verified emails", "Lead score 0–100", "AI draft, a person sends", "CRM to the sale"],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Drizzle", "Python", "FastAPI", "Playwright", "OpenAI", "Docker"],
    tech: {
      overview: "Two services that work together. A multi-tenant Next.js app on PostgreSQL holds the CRM, the inbox and the sending engines. A Python FastAPI lead engine does map-based discovery, website profiling, decision-maker finding and email verification, and the app calls it over a private, token-protected connection.",
      specs: [
        ["Services", "Next.js app and a Python FastAPI lead engine"],
        ["Database", "PostgreSQL, 97 tables, row-level tenancy"],
        ["Lead score", "0–100 from email, phone, person, role, site and fit"],
        ["Autopilot", "Every 15 min, new searches every 24 h"],
        ["Auto-pause", "At 5% bounces over 7 days"],
        ["Tests", "1,095 app tests, 2,968 lead-engine tests"],
      ],
      architecture: [
        { name: "Map discovery", text: "The lead engine searches OpenStreetMap for businesses that fit, estimating the cost and checking the budget as it goes." },
        { name: "Email finder", text: "It classifies each domain by its mail server, works out the address pattern once, verifies a single candidate, and marks catch-all domains as risky." },
        { name: "Lead scoring", text: "A 0–100 score: verified email 30, phone 15, a named person 15 (+10 for a decision maker), website 10 and fit up to 20." },
        { name: "Import and campaigns", text: "Only verified contacts are imported, tagged to their organization, and enrolled in email, LinkedIn or WhatsApp sequences." },
        { name: "Inbox and CRM", text: "A language model classifies each reply with structured output and drafts an answer. A person sends it, and the deal moves through the pipeline." },
      ],
      decisions: [
        { title: "Build on proven open source", text: "A CRM and a lead engine, both MIT-licensed, were joined rather than rewritten, with Python kept where scraping, DNS and browser libraries are strongest." },
        { title: "Database claims instead of a job queue", text: "Senders run inside the app and claim work through the database. Far simpler to run, at the cost of one instance at a time." },
        { title: "Row-level multi-tenancy", text: "Every row carries an organization ID, and code that runs outside an organization's scope throws an error instead of guessing." },
        { title: "Safety over volume", text: "WhatsApp messages and calls go only to warm contacts, enforced in the send engines themselves, and replies always wait for a person." },
      ],
      challenges: [
        { problem: "A crash halfway through a send could mean the same message goes out twice.", solution: "A unique row for each lead and step is claimed before the provider is called, and an uncertain send is marked failed rather than retried." },
        { problem: "Every customer shares one lead engine.", solution: "Each search is tagged to its organization, so a customer only ever imports their own results." },
        { problem: "Website and reply text could carry instructions aimed at the model.", solution: "That text is fenced off as untrusted data before the model sees it." },
      ],
    },
  },
  {
    id: "whisper",
    title: "Sinhala Whisper",
    short: "Open-source speech-to-text for a low-resource language",
    kind: "Model fine-tuning",
    status: "Open source",
    role: "Fine-tuning and evaluation",
    art: "wave",
    color: "#E6E1D4",
    ink: "dark",
    metric: { value: "88%", label: "validation accuracy after training on 5,365 Sinhala clips" },
    summary:
      "Sinhala has little speech tooling. I fine-tuned Whisper Small to transcribe it and published the weights openly on Hugging Face.",
    built: [
      "Fine-tuned Whisper Small on 5,365 Sinhala clips to 88% validation accuracy.",
      "Ran the full PyTorch training loop: data preparation, hyperparameter tuning and evaluation.",
      "Published the weights openly on Hugging Face for a language with little tooling.",
    ],
    flow: ["Sinhala audio", "Whisper Small, fine-tuned", "Sinhala text"],
    stack: ["Python", "PyTorch", "Hugging Face Transformers", "Whisper"],
    tech: {
      overview: "Whisper Small is an encoder-decoder speech model that was trained mostly on high-resource languages. It was fine-tuned on Sinhala speech with a full PyTorch training loop, from data preparation and hyperparameter tuning to evaluation, and the weights were published openly.",
      specs: [
        ["Base model", "Whisper Small"],
        ["Training clips", "5,365"],
        ["Learning rate", "1e-5"],
        ["Batch size", "12"],
        ["Optimizer", "Adam"],
        ["Epochs", "12"],
        ["Validation accuracy", "88%"],
      ],
    },
    // No link is shown until the real model page is known. To show it, put the address in and remove the two slashes:
    // link: { label: "Hugging Face", url: "https://huggingface.co/your-name/your-model" },
  },
  {
    id: "buffsalon",
    title: "Buff Salon AI",
    short: "Four AI assistants that run a salon: customers, owners, vendors and stylists",
    kind: "Multi-agent salon platform",
    status: "Shipped",
    role: "Design and build",
    art: "calendar",
    color: "#0E0F11",
    ink: "light",
    metric: { value: "97%", label: "of 89 test scenarios passed, up from 54% at the start" },
    summary:
      "Four AI assistants, for customers, salon owners, vendors and stylists, with 75 tools between them. Customers book, try on hairstyles and talk to it by voice. Gemini answers by default, with Claude behind the same interface as a fallback.",
    built: [
      "Built four role agents on LangChain and LangGraph with 75 tools: booking, salon management, stock and stylist schedules.",
      "Put Gemini and Claude behind one interface, with failover that tries other Gemini models first and a 15-minute circuit breaker.",
      "Made every change to a booking wait for the customer's own next message, which blocks prompt-injected confirmations.",
      "Built a model-judged eval suite of 89 scenarios and used it to raise the pass rate from 54% to 97%.",
      "Kept conversations in PostgreSQL and short-lived state in Redis, so any server can continue any chat.",
    ],
    flow: ["A message from any role", "Role check", "Role agent, 75 tools", "Gemini, Claude as fallback", "Booking confirmed"],
    stack: ["Python", "FastAPI", "LangChain", "LangGraph", "Gemini", "Gemini Live", "Claude", "PostgreSQL", "Redis", "SQLAlchemy", "Firebase Auth", "React", "Docker"],
    tech: {
      overview: "Four agents (customer, salon owner, vendor and stylist) run in one FastAPI service. Each is a tool-calling loop on LangChain with a LangGraph checkpointer, plus middleware that trims history and fails over between models. The customer agent books salons, generates hairstyle try-ons and talks over live voice.",
      specs: [
        ["Agents", "4, one for each role"],
        ["Tools", "75 (26 customer, 16 owner, 24 vendor, 9 stylist)"],
        ["Models", "Gemini by default, Claude as fallback"],
        ["Eval suite", "89 scenarios, 54% to 97% passing"],
        ["Latency", "4.5 s median, no errors in 32 runs"],
        ["Memory", "Last 12 turns, old tool output cut to 500 characters"],
        ["API", "13 routes and a WebSocket for voice"],
      ],
      architecture: [
        { name: "Role check", text: "The backend verifies the Firebase token, loads the user's role from the database, and lets each role reach only its own assistant." },
        { name: "Agent API", text: "One FastAPI service with 13 routes and a WebSocket for live voice serves all four assistants." },
        { name: "Agent loop", text: "A tool-calling loop keeps the last 12 turns of the conversation and cuts older tool output short, so long chats stay fast." },
        { name: "Model layer", text: "Gemini answers by default. When a call fails it retries, moves to other Gemini models, and only then falls back to Claude." },
        { name: "Confirm gate", text: "A tool that changes something stores the exact plan, and it only runs when the customer's next message confirms it." },
        { name: "Shared state", text: "Conversation history is saved in PostgreSQL and short-lived state in Redis with expiry times, so any server can continue any chat." },
      ],
      decisions: [
        { title: "Failover in middleware", text: "LangChain's built-in fallbacks made the agent stop calling tools, so failover was written as middleware around the agent instead." },
        { title: "Other Gemini models before Claude", text: "Each Gemini model has its own quota, so they are tried first. A 15-minute circuit breaker stops a failing model from adding delay to every turn." },
        { title: "Writes wait for the next message", text: "A change is never confirmed in the same turn it was proposed, which blocks prompts that try to propose and confirm in one go." },
        { title: "Trim by turns, not messages", text: "One booking turn can use seven or eight messages, so history is cut by whole turns to keep each one intact." },
      ],
      challenges: [
        { problem: "Free-tier Gemini took 10 to 70 seconds per call.", solution: "Model failover, and turning off the model's slower thinking mode, brought calls down to about a second on a billed key." },
        { problem: "The first eval passed only 48 of 89 scenarios, with made-up answers and false claims of done.", solution: "Fixes driven by the model-judged eval suite raised it to 86 of 89, and the last three passed on a re-test." },
        { problem: "A stale yes once booked the wrong service.", solution: "A failed turn now drops the pending plan, and a stopped turn closes any open tool calls." },
      ],
    },
    // The code is in a private repository, so no link is shown.
  },
  {
    id: "sales",
    title: "Sales Agent",
    short: "A sales chat agent that asks a person before it places an order",
    kind: "Sales agent",
    status: "Shipped",
    role: "Build",
    art: "chat",
    color: "#E6E1D4",
    ink: "dark",
    metric: { value: "5", label: "tools: four that only read, and one that orders only after a person approves" },
    summary:
      "A sales chat agent on LangGraph and GPT-4o. It answers product questions, recommends from past purchases, and places an order only after a person approves it.",
    built: [
      "Built a LangGraph agent on GPT-4o with five tools over a SQLite store of products, customers and orders.",
      "Kept read-only tools apart from the order tool, and paused the graph before every order so a person can approve or deny it.",
      "Recommended products from the categories a customer bought before.",
      "Sent tool errors back to the model as messages it can fix, instead of letting the chat crash.",
      "Built a Streamlit chat with Approve and Deny buttons for each order.",
    ],
    flow: ["Customer message", "GPT-4o agent", "Read-only tools", "A person approves", "Order placed"],
    stack: ["Python", "LangGraph", "LangChain", "GPT-4o", "Streamlit", "Flask", "SQLite"],
    link: { label: "GitHub", url: "https://github.com/thisal-thulnith/aiagentsales" },
  },
  {
    id: "construction",
    title: "Construction Agent",
    short: "Project planning and booking agents for a construction company",
    kind: "Multi-agent platform",
    status: "Shipped",
    role: "Build",
    art: "docs",
    color: "#0E0F11",
    ink: "light",
    metric: { value: "6", label: "specialist agents under one supervisor, from sprint plans to weekly updates" },
    summary:
      "Two agent systems for a construction company. A supervisor sends project requests to six specialists that turn uploaded documents into sprint plans and progress updates, and a customer-facing agent books equipment and labour.",
    built: [
      "Built a LangGraph supervisor that sends each request to one of six specialists: sprint planning, sprint comparison, weekly updates, progress, general questions and summaries.",
      "Read uploaded PDF and Word files, with Unstructured as a fallback, and turned them into sprint plans.",
      "Built a customer-facing GPT-4 agent that books equipment and labour through eight SQL tools that check availability first.",
      "Asked for confirmation before every booking, never guessed a price without a daily rate, and limited each user to five requests a minute.",
    ],
    flow: ["Uploaded documents", "Parsing", "Supervisor", "6 specialist agents", "Sprint plan or update"],
    stack: ["Python", "FastAPI", "LangGraph", "LangChain", "GPT-4o mini", "GPT-4", "PostgreSQL", "Redis", "Docker", "nginx"],
    link: { label: "GitHub", url: "https://github.com/thisal-thulnith/Project-Manager-Agent" },
  },
];

// The site is one scroll story. Each entry below is one step of it: a label, a title and ONE short line.
// Keep the lines short; the 3D beside them does the rest.

// Steps 1 to 3: what I do.
export const services = [
  { label: "01 · AI/ML systems", title: "Systems that think.", text: "Agents, models, and the evals that keep them honest.", shown: "One supervisor bringing seven agents online" },
  { label: "02 · Robotics", title: "Machines that move.", text: "Intelligence, outside the screen.", shown: "A drone scanning the ground below it" },
  { label: "03 · Real-world problems", title: "Solutions that matter.", text: "Built for real people and the problems they actually have.", shown: "One point reaching out across the world" },
];

// One line per project for the story, keyed by the project's id. Lead with the outcome.
export const pitches = {
  stocknetwork: "An AI stock assistant, live for 500+ investors.",
  zorum: "AI agents that run a shop's WhatsApp.",
  confluence: "A daily trade signal that explains itself.",
  symular: "Outreach drafted by AI, approved by a person.",
  whisper: "Speech-to-text for an overlooked language.",
  buffsalon: "Four AI assistants that run a salon.",
  sales: "A sales agent that asks before it orders.",
  construction: "Project documents turned into sprint plans.",
};

// The story section. `big` is the huge outlined word behind each step. Keep every line this short.
export const story = [
  { big: "2024", title: "A question.", text: "Foundation in Computer Science with AI. 1st at SSQCAS." },
  { big: "24–25", title: "First real users.", text: "AI/ML intern at Trinet Innovations." },
  { big: "2025", title: "CodeGen International.", text: "Trainee, AI/ML research and product." },
  { big: "2026", title: "Associate engineer.", text: "AI/ML research and product, end to end." },
  { big: "Tools", title: "The toolbox.", text: "Python · LangGraph · PyTorch · FastAPI · AWS" },
  { big: "Next", title: "Outside the screen.", text: "Where AI meets robotics." },
];

// Experience: newest first. The track record draws these as a ladder, oldest at the bottom.
export const experience = [
  {
    role: "Associate AI/ML Research & Product Engineer",
    org: "CodeGen International",
    period: "2026 – now",
    note: "Agentic AI features end to end: architecture, build, evaluation and release.",
  },
  {
    role: "Trainee, AI/ML Research & Product",
    org: "CodeGen International",
    period: "2025 – 2026",
    note: "RAG pipelines and multi-agent orchestration, from research prototype to internal release.",
  },
  {
    role: "AI/ML Intern",
    org: "Trinet Innovations",
    period: "2024 – 2025",
    note: "LLM-powered chatbots and conversational agents for support automation.",
  },
];

// Education: newest first. `state` is the short line under each one; `done: false` draws it as still running.
export const education = [
  {
    title: "BSc (Hons) Computing",
    org: "Arden University, UK",
    state: "In progress",
    done: false,
    period: "2026 – 2027",
  },
  {
    title: "Foundation in Computer Science with Artificial Intelligence",
    org: "NIBM Sri Lanka",
    state: "Completed · Merit",
    done: true,
    period: "2024 – 2025",
  },
];

export const awards = [
  { place: "1st", title: "SSQCAS AI Competition", note: "International selection" },
  { place: "3rd", title: "AURORA 2024 AI Competition", note: "" },
  { place: "Top 10", title: "AgCelerator Pitching Event", note: "" },
  { place: "Top 20", title: "HackX 2024", note: "University of Kelaniya" },
  { place: "Top 100", title: "Dialog Innovation Competition", note: "" },
];

export const skills = [
  { group: "Generative AI", items: ["LangGraph", "LangChain", "Multi-agent orchestration", "Supervisor patterns", "RAG", "Tool calling", "Structured outputs", "Fine-tuning", "MCP"] },
  { group: "LLM evaluation", items: ["Eval harness design", "Golden datasets", "LLM-as-a-judge", "Regression suites", "Hallucination reduction", "Tracing", "Cost optimisation"] },
  { group: "Machine learning", items: ["Deep learning", "NLP", "Transformers", "Speech recognition", "Transfer learning", "PyTorch", "TensorFlow", "Hugging Face", "scikit-learn"] },
  { group: "Models", items: ["Claude", "GPT-4", "Gemini", "Groq", "Whisper", "Llama via Ollama"] },
  { group: "Backend and data", items: ["Python", "FastAPI", "Django", "PostgreSQL", "pgvector", "Redis", "SQLAlchemy", "ChromaDB", "Neo4j"] },
  { group: "Cloud and DevOps", items: ["Docker", "AWS EC2", "GitHub Actions", "pytest", "mypy", "Git"] },
  { group: "Full-stack", items: ["Next.js", "React", "TypeScript", "Tailwind", "Flutter"] },
];
