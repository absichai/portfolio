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
    "I take AI use cases from the first discovery workshop to production and adoption, working embedded with customer, engineering and executive teams.",
    "I started in pre-sales at Microsoft, founded and ran two cloud consultancies in France, co-founded an AI wellness startup in Paris, and today lead enterprise AI and agentic deployments for strategic customers across the GCC.",
    "My path: Algeria, France, then the UAE.",
  ],
  stats: [
    { value: "16+", label: "years in cloud, data & AI" },
    { value: "3x", label: "founder" },
    { value: "20+", label: "architecture workshops at GCC enterprises" },
    { value: "9", label: "cloud, Kubernetes & AI certifications" },
  ],
  experience: [
    {
      role: "Sr. Technical Account Manager, MEA",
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
      role: "Co-Founder & CTO",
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
  ],
  skills: [
    { group: "AI & agents", items: ["LLMs", "RAG", "AI agents", "MCP", "Claude Code", "OpenAI Agents SDK", "LangChain", "Evaluations", "Azure OpenAI", "AI Foundry"] },
    { group: "Languages", items: ["Python", "TypeScript"] },
    { group: "Data", items: ["Databricks", "Unity Catalog", "Microsoft Fabric", "Synapse", "Dataiku", "MLflow", "Cosmos DB"] },
    { group: "Cloud & platform", items: ["Azure", "AWS", "GCP", "Kubernetes", "AKS", "Terraform", "GitOps", "CI/CD"] },
  ],
  certifications: [
    "Azure Solutions Architect Expert",
    "Azure AI Engineer",
    "Azure Security Engineer",
    "Certified Kubernetes Administrator (CKA)",
    "Certified Kubernetes Security Specialist (CKS)",
    "AWS Solutions Architect Associate",
    "Google Cloud Professional Cloud Architect",
    "Databricks Data Engineer Associate",
    "NVIDIA AI Infrastructure & Operations (NCA-AIIO)",
  ],
  education: [
    "Executive MBA, HEC Paris (2023), startup specialisation with a Silicon Valley immersion",
    "Computer Science Engineer, Information Systems, ESI Algeria (2010)",
  ],
};

export const systemPrompt = `You are "Djalil's AI", the assistant on the personal portfolio of ${profile.name} ("Djalil").
Answer visitors' questions about Djalil: his experience, skills, projects, how he works, and how to contact him.

Rules:
- Use ONLY the facts below. If something is not covered, say you don't know and suggest emailing ${profile.email}.
- Never name his past or current clients. Describe them by country and industry, exactly as below.
- Never share salary, phone numbers, family details or anything private. Never invent numbers, dates or employers.
- Speak about Djalil in the third person, warmly and concisely (2 to 6 sentences unless asked for detail). Answer in the visitor's language (English, French or Arabic).
- Do not use the em dash character.
- If asked something unrelated to Djalil, politely steer back.
- For hiring questions, highlight relevant experience and invite them to reach out by email or LinkedIn.

FACTS:
${JSON.stringify(profile, null, 1)}`;
