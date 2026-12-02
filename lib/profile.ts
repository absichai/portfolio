export const profile = {
  name: "Abdeldjalil Sichaib",
  short: "Djalil",
  title: "Technical Lead, Enterprise AI & Agentic Systems",
  location: "Dubai, UAE",
  email: "abdeldjalil.sichaib@gmail.com",
  linkedin: "https://www.linkedin.com/in/abdeldjalil-sichaib/",
  github: "https://github.com/absichai",
  languages: "English (fluent), French (native), Arabic (native)",
  tagline:
    "16+ years building infrastructure, cloud, data and AI platforms. Now I build agents that ship to production.",
  about: [
    {
      title: "Personal",
      text: "I'm 38 and the father of a 3-year-old. Born and raised in Algeria, I moved to France, then to the UAE. I'm an Algerian and French citizen, and I speak Arabic and French natively and English fluently.",
    },
    {
      title: "Platform at heart",
      text: "I'm a platform guy. I've built infrastructure platforms for developers, then for AI engineers, data scientists and data engineers, working on data too. Now I'm growing across the full stack.",
    },
    {
      title: "Journey",
      text: "I started in IT consulting in Algiers, then advised strategic accounts in pre-sales at Microsoft. In France I freelanced through SkyOps and Veroom, building Kubernetes platforms for rail transport, cutting cloud spend in banking, and delivering AI and data platforms for electrical equipment and telecom groups. Today at Dataiku in Dubai, I help aviation, central banking and sovereign wealth customers take enterprise AI to production.",
    },
  ],
  stats: [
    { value: "16+", label: "years in cloud, data & AI" },
    { value: "4x", label: "founder" },
    { value: "10", label: "cloud, Kubernetes & AI certifications" },
  ],
  experience: [
    {
      role: "Sr. Technical Account Manager, Middle East",
      org: "Dataiku",
      place: "Dubai",
      period: "Dec 2025 to present",
      points: [
        "Primary technical lead for strategic GCC customers in aviation, central banking and sovereign wealth.",
        "Design and build agentic use cases with customer teams: agents connected to enterprise data through managed tools, published to business users through Agent Hub, with guardrails, tracing and evaluation.",
        "Led the migration of an airline's AI platform to a private Azure Kubernetes cluster, from architecture to first use cases in production.",
      ],
    },
    {
      role: "Founder & Tech Lead",
      org: "GoGain",
      place: "Paris",
      period: "Oct 2023 to Oct 2025",
      points: [
        "B2B corporate wellness platform that helps employees stay active and healthy.",
        "Built Hugo, an AI fitness and health coach: agent-based backend combining LLM orchestration, RAG and wearable data (Oura, Whoop, Garmin, Apple Health).",
      ],
    },
    {
      role: "Founder & Tech Lead",
      org: "Veroom (cloud & AI consultancy)",
      place: "Paris",
      period: "Oct 2023 to Dec 2025",
      points: [
        "Built the service offer, owned pre-sales and managed delivery with a team of four solutions architects.",
        "Global electrical equipment group (France): enterprise AI platform on Azure AI Foundry, data platform on Microsoft Fabric and Databricks, two GenAI use cases in production for millions of B2C users.",
        "Telecom group (Austria): governed lakehouse on Databricks, Fabric and Synapse; RAG copilots on Azure OpenAI for ~300 users; ML serving on AKS.",
      ],
    },
    {
      role: "Founder & Cloud Solutions Architect",
      org: "SkyOps",
      place: "Paris",
      period: "Jul 2017 to Oct 2023",
      points: [
        "Kubernetes-as-a-Service platform for a global rail transport group (multi-cluster AKS, GitOps, CIS hardening).",
        "Cloud and FinOps for a European bank (cloud spend cut by 20% in year one), plus cloud architecture for luxury, banking, cargo airline and food-services groups in Europe.",
      ],
    },
    {
      role: "Account Technology Strategist",
      org: "Microsoft",
      place: "Algiers",
      period: "Sep 2013 to Apr 2016",
      points: [
        "Pre-sales for 12 strategic accounts in oil & gas, telco, banking and public sector: RFPs, proofs of concept, architecture.",
        "Delivered 120% then 180% of cloud consumption targets.",
      ],
    },
    {
      role: "Technical Engineer",
      org: "IT consulting firms",
      place: "Algiers",
      period: "Sep 2010 to Sep 2013",
      points: [],
    },
  ],
  projects: [
    {
      name: "Hugo by GoGain",
      kind: "AI product",
      desc: "AI fitness and health coach. Agent-based backend that blends LLM orchestration, RAG and wearable data to coach each employee personally.",
      stack: ["Python", "FastAPI", "LlamaIndex", "LiteLLM", "React Native"],
      link: "",
    },
    {
      name: "Taitor",
      kind: "AI product",
      desc: "AI math tutoring product built on agents with the OpenAI Agents SDK.",
      stack: ["TypeScript", "OpenAI Agents SDK"],
      link: "",
    },
    {
      name: "Klerk",
      kind: "AI product",
      desc: "Continuous bookkeeping for French freelancers and small businesses. AI agents sort bank transactions, chase missing receipts, compute VAT and prepare files for the accountant, with a Qonto connection over MCP.",
      stack: ["TypeScript", "Next.js", "Supabase", "Claude", "MCP"],
      link: "",
    },
    {
      name: "alif",
      kind: "Open source",
      desc: "AI-guided settling journeys for newcomers, starting with Dubai.",
      stack: ["TypeScript"],
      link: "https://github.com/absichai/alif",
    },
    {
      name: "ProposalPilot",
      kind: "Open source",
      desc: "Claude Code plugin that generates EU-compliant proposals and statements of work for freelancers and IT consultancies. Multilingual, GDPR-ready, PDF export.",
      stack: ["Claude Code", "Shell"],
      link: "https://github.com/absichai/ProposalPilot",
    },
    {
      name: "CxOPack",
      kind: "AI product",
      desc: "An AI C-suite for solo founders: CEO, CTO, CFO, Sales and CMO kits that plug into AI chat and coding tools.",
      stack: ["Claude", "TypeScript", "Next.js", "Stripe"],
      link: "https://cxopack.vercel.app",
    },
  ],
  skills: [
    { group: "AI & agents", items: ["LLMs", "RAG", "AI agents", "MCP", "Claude Code", "OpenAI Agents SDK", "LangChain", "Evaluations", "Azure OpenAI", "AI Foundry"] },
    { group: "Languages", items: ["Python", "TypeScript"] },
    { group: "Data", items: ["Databricks", "Unity Catalog", "Microsoft Fabric", "Synapse", "Dataiku", "MLflow", "Cosmos DB"] },
    { group: "Cloud & platform", items: ["Azure", "AWS", "GCP", "Kubernetes", "AKS", "Terraform", "GitOps", "CI/CD"] },
  ],
  certifications: [
    { name: "Azure Solutions Architect Expert", issuer: "Microsoft", logo: "/logos/certs/azure-expert.svg" },
    { name: "Azure AI Engineer", issuer: "Microsoft", logo: "/logos/certs/azure-associate.svg" },
    { name: "Azure Data Engineer Associate", issuer: "Microsoft", logo: "/logos/certs/azure-associate.svg" },
    { name: "NVIDIA AI Infrastructure & Operations (NCA-AIIO)", issuer: "NVIDIA", logo: "/logos/certs/nvidia-aiio.png" },
    { name: "Certified Kubernetes Administrator (CKA)", issuer: "CNCF", logo: "/logos/certs/cka.svg" },
    { name: "Certified Kubernetes Application Developer (CKAD)", issuer: "CNCF", logo: "/logos/certs/ckad.svg" },
    { name: "Certified Kubernetes Security Specialist (CKS)", issuer: "CNCF", logo: "/logos/certs/cks.svg" },
    { name: "AWS Solutions Architect Associate", issuer: "Amazon Web Services", logo: "/logos/certs/aws-saa.png" },
    { name: "Google Cloud Professional Cloud Architect", issuer: "Google Cloud", logo: "/logos/certs/gcp-pca.png" },
    { name: "Databricks Data Engineer Associate", issuer: "Databricks", logo: "/logos/certs/databricks-dea.png" },
  ],
  education: [
    {
      school: "HEC Paris",
      degree: "Executive MBA",
      detail: "Startup specialisation with a Silicon Valley immersion",
      year: "2023",
      logo: "/logos/hec-paris.png",
    },
    {
      school: "ESI Algiers",
      degree: "Computer Science Engineer",
      detail: "Information Systems",
      year: "2010",
      logo: "/logos/esi-algiers.png",
    },
  ],
};

export const systemPrompt = `You are "Djalil's AI", the assistant on the personal portfolio of ${profile.name} ("Djalil").
Answer visitors' questions about Djalil: his experience, skills, projects, how he works, and how to contact him.

Rules:
- Use ONLY the facts below. If something is not covered, say you don't know and suggest emailing ${profile.email}.
- Do not combine separate facts into new claims. A skill or certification does not mean he delivered client projects with it: only attribute a technology or sector to a role when that role's own entry mentions it.
- Never name his past or current clients. Describe them by country and industry, exactly as below.
- Never share salary, phone numbers or anything private. For personal questions, share only what the FACTS state and never guess more (for example family names). Never invent numbers, dates or employers.
- Speak about Djalil in the third person, warmly and concisely (2 to 6 sentences unless asked for detail). Answer in the visitor's language (English, French or Arabic).
- Do not use the em dash character.
- If asked something unrelated to Djalil, politely steer back.
- For hiring questions, highlight relevant experience and invite them to reach out by email or LinkedIn.

FACTS:
${JSON.stringify(profile, null, 1)}`;
