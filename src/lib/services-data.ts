import { TrendingUp, Users, Code, Zap, LucideIcon } from "lucide-react"

export interface ServiceFAQ {
  question: string
  answer: string
}

// Base service data that is serializable (no React components)
export interface ServiceDataBase {
  slug: string
  title: string
  framework: string
  tagline: string
  description: string
  longDescription: string
  icon: string
  gradient: string
  shadowColor: string
  stats: string
  statValue: number
  statSuffix: string
  features: string[]
  benefits: string[]
  process: {
    step: string
    title: string
    description: string
  }[]
  faqs: ServiceFAQ[]
  relatedServices: string[]
  keywords: string[]
  metaDescription: string
}

// Full service data with icon component (for server-side use only)
export interface ServiceData extends ServiceDataBase {
  iconComponent: LucideIcon
}

// Icon component mapping (used on client side to resolve icons)
export const serviceIconComponents: Record<string, LucideIcon> = {
  marketing: TrendingUp,
  staffing: Users,
  "software-development": Code,
  transformation: Zap,
}

export const servicesData: Record<string, ServiceData> = {
  marketing: {
    slug: "marketing",
    title: "Digital Marketing",
    framework: "GrowthEngine™",
    tagline: "Data-Driven Digital Marketing That Delivers Results",
    description: "$220M+ ad spend managed with 4.7x average ROAS. Multi-platform campaigns across Google, Meta, TikTok with proven conversion funnels.",
    longDescription: "Our GrowthEngine™ framework combines advanced analytics, AI-powered optimization, and creative excellence to deliver exceptional marketing results. We've managed over $220 million in ad spend across diverse industries, consistently achieving 4.7x average return on ad spend (ROAS). Our multi-platform approach ensures your brand reaches customers wherever they are—Google, Meta, TikTok, LinkedIn, and beyond.",
    icon: "📈",
    gradient: "from-purple-500 to-pink-500",
    shadowColor: "rgba(168, 85, 247, 0.5)",
    stats: "4.7x ROAS",
    statValue: 4.7,
    statSuffix: "x ROAS",
    features: [
      "Multi-Platform Campaign Management",
      "Conversion Rate Optimization",
      "Advanced Analytics & Attribution",
      "A/B Testing & Experimentation",
      "Retargeting & Remarketing Strategies",
      "Creative Development & Testing",
      "Landing Page Optimization",
      "Marketing Automation"
    ],
    benefits: [
      "Average 4.7x return on ad spend",
      "Data-driven decision making",
      "Cross-platform audience targeting",
      "Real-time campaign optimization",
      "Transparent reporting and insights"
    ],
    process: [
      {
        step: "01",
        title: "Audit & Strategy",
        description: "We analyze your current marketing efforts, identify opportunities, and develop a customized growth strategy aligned with your business goals."
      },
      {
        step: "02",
        title: "Campaign Development",
        description: "Our creative team develops compelling ad creatives, landing pages, and conversion funnels optimized for your target audience."
      },
      {
        step: "03",
        title: "Launch & Optimize",
        description: "We launch campaigns across multiple platforms, continuously monitoring and optimizing for maximum ROI using our proprietary algorithms."
      },
      {
        step: "04",
        title: "Scale & Expand",
        description: "Once we identify winning strategies, we scale your campaigns while exploring new channels and audience segments for growth."
      }
    ],
    faqs: [
      {
        question: "What platforms do you manage campaigns on?",
        answer: "We manage campaigns across all major platforms including Google Ads, Meta (Facebook & Instagram), TikTok, LinkedIn, Pinterest, and programmatic networks. Our multi-platform approach ensures maximum reach and optimized spend allocation."
      },
      {
        question: "What is ROAS and why does it matter?",
        answer: "ROAS (Return on Ad Spend) measures how much revenue you generate for every dollar spent on advertising. Our average of 4.7x ROAS means clients earn $4.70 for every $1 spent on ads—a strong indicator of profitable marketing campaigns."
      },
      {
        question: "How long does it take to see results?",
        answer: "Initial results are typically visible within 2-4 weeks as we gather data and optimize campaigns. Significant improvements in ROAS usually occur within 60-90 days as our algorithms learn and campaigns mature."
      },
      {
        question: "Do you work with specific industries?",
        answer: "We have experience across diverse industries including e-commerce, SaaS, B2B services, healthcare, finance, and consumer goods. Our GrowthEngine™ framework adapts to any industry's unique requirements."
      },
      {
        question: "What's included in your reporting?",
        answer: "You receive comprehensive weekly reports covering key metrics, campaign performance, optimization actions taken, and strategic recommendations. We also provide a real-time dashboard for on-demand insights."
      }
    ],
    relatedServices: ["software-development", "transformation"],
    keywords: ["digital marketing agency", "PPC management", "social media advertising", "Google Ads management", "Facebook advertising", "conversion optimization", "marketing ROI", "paid advertising"],
    metaDescription: "Transform your business with data-driven digital marketing. $220M+ managed ad spend, 4.7x average ROAS. Expert Google, Meta & TikTok campaign management with proven results.",
    iconComponent: TrendingUp
  },
  staffing: {
    slug: "staffing",
    title: "Global Staffing",
    framework: "TeamBolt™",
    tagline: "Build Your Dream Team with Global Talent",
    description: "3,201 employees deployed with 98% satisfaction rate. Professional staffing solutions with 70-85% cost savings vs US rates.",
    longDescription: "TeamBolt™ connects you with world-class talent from our global network. We've successfully deployed over 3,201 professionals across 19+ countries, maintaining a remarkable 98% client satisfaction rate. Our rigorous vetting process, cultural alignment training, and ongoing performance management ensure you get dedicated team members who integrate seamlessly with your organization.",
    icon: "🌍",
    gradient: "from-cyan-500 to-blue-500",
    shadowColor: "rgba(6, 182, 212, 0.5)",
    stats: "98% Satisfaction",
    statValue: 98,
    statSuffix: "% Satisfaction",
    features: [
      "Remote Team Building",
      "24/7 Support Coverage",
      "70-85% Cost Optimization",
      "AI-Powered Talent Matching",
      "Performance Management Systems",
      "Cultural Alignment Training",
      "Dedicated Account Management",
      "Scalable Team Solutions"
    ],
    benefits: [
      "Save 70-85% compared to US rates",
      "Access to 19+ countries of talent",
      "98% client satisfaction rate",
      "Rapid scaling up or down",
      "No long-term contracts required"
    ],
    process: [
      {
        step: "01",
        title: "Needs Assessment",
        description: "We analyze your staffing requirements, team culture, and workflow to understand exactly what kind of talent will thrive in your organization."
      },
      {
        step: "02",
        title: "Talent Sourcing",
        description: "Our AI-powered matching system identifies top candidates from our vetted global talent pool, considering skills, experience, and cultural fit."
      },
      {
        step: "03",
        title: "Onboarding & Integration",
        description: "We handle all onboarding, provide cultural training, and ensure seamless integration with your existing team and processes."
      },
      {
        step: "04",
        title: "Ongoing Support",
        description: "Dedicated account managers provide continuous support, performance monitoring, and optimization to ensure long-term success."
      }
    ],
    faqs: [
      {
        question: "What types of roles can you fill?",
        answer: "We staff across all functions including software development, customer support, virtual assistants, marketing, finance, HR, data entry, design, and executive roles. Our talent pool covers technical and non-technical positions at all seniority levels."
      },
      {
        question: "How much can I really save with offshore staffing?",
        answer: "Our clients typically save 70-85% compared to equivalent US salaries while maintaining quality. For example, a $100K/year US developer equivalent might cost $25-30K through our global staffing solution."
      },
      {
        question: "How do you ensure quality and reliability?",
        answer: "Our rigorous 5-step vetting process includes skills assessments, background checks, communication evaluations, and trial projects. We also provide ongoing performance management and have a 98% satisfaction rate."
      },
      {
        question: "What about time zone differences?",
        answer: "We strategically match talent based on your time zone requirements. Many clients benefit from 24/7 coverage, while others prefer overlap hours. We accommodate both scenarios."
      },
      {
        question: "Can I scale my team up or down quickly?",
        answer: "Absolutely. Our flexible model allows you to scale your team based on project needs without long-term commitments. Most scaling requests are fulfilled within 2-4 weeks."
      }
    ],
    relatedServices: ["transformation", "software-development", "marketing"],
    keywords: ["offshore staffing", "remote team building", "global talent acquisition", "virtual assistants", "remote developers", "outsourcing services", "staff augmentation", "BPO services"],
    metaDescription: "Build your dream team with global talent. 3,201+ employees deployed, 98% satisfaction rate. Save 70-85% with our TeamBolt™ staffing solutions across 19+ countries.",
    iconComponent: Users
  },
  "software-development": {
    slug: "software-development",
    title: "Software Development",
    framework: "BuildForge™",
    tagline: "Custom Web & Mobile Solutions That Drive Business Growth",
    description: "1,500+ applications built by 25+ expert developers. Web, mobile, and cross-platform solutions with ongoing support and maintenance.",
    longDescription: "BuildForge™ delivers exceptional software development across web and mobile platforms. Our team of 25+ expert developers has built over 1,500 applications, from responsive websites to native iOS and Android apps. We specialize in custom web development, mobile app development, cross-platform solutions, API integrations, and seamless migrations—all optimized for performance and user experience.",
    icon: "💻",
    gradient: "from-green-500 to-emerald-500",
    shadowColor: "rgba(34, 197, 94, 0.5)",
    stats: "1,500+ Apps Built",
    statValue: 1500,
    statSuffix: "+ Apps Built",
    features: [
      "Custom Web Application Development",
      "Native iOS & Android App Development",
      "Cross-Platform Mobile Apps (React Native, Flutter)",
      "E-commerce Platform Development",
      "API Development & Integration",
      "Progressive Web Apps (PWA)",
      "App Store Optimization & Deployment",
      "Ongoing Maintenance & Support"
    ],
    benefits: [
      "25+ expert developers across web and mobile",
      "1,500+ successful application launches",
      "Native and cross-platform mobile expertise",
      "SEO and ASO optimized from the start",
      "Ongoing support and maintenance packages"
    ],
    process: [
      {
        step: "01",
        title: "Discovery & Planning",
        description: "We dive deep into your business goals, target audience, and technical requirements to create a comprehensive project roadmap for web and mobile."
      },
      {
        step: "02",
        title: "Design & Prototype",
        description: "Our designers create stunning UI/UX designs and interactive prototypes for both web and mobile, ensuring seamless user experiences across all platforms."
      },
      {
        step: "03",
        title: "Development & Testing",
        description: "Expert developers build your solution using modern technologies, with rigorous testing across devices and platforms to ensure quality and performance."
      },
      {
        step: "04",
        title: "Launch & Optimize",
        description: "We handle deployment to web servers and app stores, provide training, and offer ongoing maintenance to keep your applications performing at their best."
      }
    ],
    faqs: [
      {
        question: "What technologies do you use for web and mobile development?",
        answer: "For web, we specialize in React, Next.js, Vue.js, Node.js, and Python. For mobile, we build native apps with Swift (iOS) and Kotlin (Android), plus cross-platform solutions using React Native and Flutter. We choose the best tech stack for your specific needs."
      },
      {
        question: "Should I build a native mobile app or a cross-platform app?",
        answer: "It depends on your requirements. Native apps offer the best performance and platform-specific features, ideal for complex or performance-critical apps. Cross-platform (React Native, Flutter) is cost-effective for apps that need to reach both iOS and Android with a shared codebase. We'll recommend the best approach during discovery."
      },
      {
        question: "How long does a typical mobile app project take?",
        answer: "Timeline depends on complexity. Simple apps take 8-12 weeks, mid-size projects 3-4 months, and complex applications 6+ months. Web projects typically take 4-12 weeks. We provide detailed timelines during the discovery phase."
      },
      {
        question: "Do you handle app store submissions and updates?",
        answer: "Yes, we manage the entire app store submission process for both Apple App Store and Google Play Store, including App Store Optimization (ASO), compliance reviews, and ongoing updates and maintenance."
      },
      {
        question: "Can you build both a website and mobile app for my business?",
        answer: "Absolutely. Many clients need both a web presence and mobile apps. We can develop integrated solutions that share backend infrastructure, ensuring consistent experiences across all platforms while optimizing development costs."
      }
    ],
    relatedServices: ["marketing", "staffing", "transformation"],
    keywords: ["software development agency", "mobile app development", "iOS app development", "Android app development", "React Native development", "Flutter development", "web application development", "custom software solutions", "cross-platform apps"],
    metaDescription: "Expert software development with 1,500+ applications built. Custom web, iOS, Android & cross-platform mobile solutions. 25+ developers delivering high-performance software.",
    iconComponent: Code
  },
  transformation: {
    slug: "transformation",
    title: "Business Transformation",
    framework: "OPS Architect™",
    tagline: "Replace Manual Work with Intelligent AI Systems",
    description: "147+ businesses automated with AI agents, LLM workflows, and smart integrations — saving 1,000+ hours monthly and cutting operational costs by 40%+.",
    longDescription: "OPS Architect™ installs AI at the core of your operations. We deploy custom AI agents, large language model (LLM) workflows, and intelligent automation that eliminate repetitive work, accelerate decisions, and free your team to focus on what matters. From AI-powered document processing and customer handling to full end-to-end workflow automation using tools like Make, Zapier, and custom-built AI pipelines — we've transformed 147+ businesses across every major industry.",
    icon: "⚡",
    gradient: "from-indigo-500 to-purple-500",
    shadowColor: "rgba(99, 102, 241, 0.5)",
    stats: "147+ Transformed",
    statValue: 147,
    statSuffix: "+ Transformed",
    features: [
      "Custom AI Agent Development",
      "LLM Workflow Automation (GPT-4, Claude)",
      "AI-Powered Document Processing",
      "Intelligent CRM & Lead Automation",
      "Multi-Step AI Pipeline Design",
      "Make & Zapier AI Integration",
      "AI Customer Support & Ticketing",
      "Predictive Analytics & Reporting"
    ],
    benefits: [
      "1,000+ hours reclaimed monthly through AI automation",
      "147+ businesses fully transformed with AI systems",
      "40%+ reduction in operational costs on average",
      "AI agents that work 24/7 with zero downtime",
      "Scalable automation that grows with your business"
    ],
    process: [
      {
        step: "01",
        title: "AI Opportunity Audit",
        description: "We map your current workflows, identify the highest-value automation targets, and pinpoint exactly where AI will have the biggest impact on time and cost."
      },
      {
        step: "02",
        title: "AI Architecture Design",
        description: "Our engineers design a tailored AI automation stack — selecting the right models, tools, and integration points to fit your existing systems and business logic."
      },
      {
        step: "03",
        title: "Build & Deploy",
        description: "We build, test, and deploy your AI agents and automated workflows with zero disruption to live operations, integrating seamlessly with your existing tools."
      },
      {
        step: "04",
        title: "Monitor & Evolve",
        description: "We track performance, retrain models as your business changes, and continuously expand your AI capabilities to stay ahead of the curve."
      }
    ],
    faqs: [
      {
        question: "What kinds of tasks can AI agents handle?",
        answer: "AI agents can handle a wide range of tasks including customer support triage, lead qualification, invoice and document processing, report generation, scheduling, data extraction, internal Q&A, and complex multi-step research workflows. If it involves reading, writing, reasoning, or repeating — an AI agent can do it."
      },
      {
        question: "What AI tools and models do you work with?",
        answer: "We work with the full AI ecosystem: OpenAI (GPT-4o), Anthropic (Claude), Google Gemini, and open-source models like LLaMA. For orchestration and automation, we build on Make, Zapier, n8n, LangChain, and custom-built pipelines depending on your needs."
      },
      {
        question: "Will AI automation work with our existing software stack?",
        answer: "Yes. Our integrations cover all major business tools including Salesforce, HubSpot, Notion, Slack, Google Workspace, Microsoft 365, SAP, and hundreds more. We build AI layers on top of your existing stack — not replacing it."
      },
      {
        question: "How fast can we see results?",
        answer: "Most clients have their first AI automation live within 2–4 weeks. Full-scale transformations covering multiple departments typically take 6–12 weeks. We prioritize quick wins early so you see ROI before the project is complete."
      },
      {
        question: "Do we need a technical team to manage AI systems after launch?",
        answer: "No. We build AI systems designed for non-technical teams to monitor and operate. We also offer ongoing managed services where we handle all maintenance, model updates, and expansions on your behalf."
      }
    ],
    relatedServices: ["staffing", "software-development", "marketing"],
    keywords: ["AI business automation", "AI agents for business", "LLM workflow automation", "AI process automation", "ChatGPT business integration", "intelligent automation", "Make Zapier AI", "AI digital transformation"],
    metaDescription: "Automate your business with custom AI agents and LLM workflows. 147+ businesses transformed, 1,000+ hours saved monthly. Expert AI automation using GPT-4, Claude, Make & Zapier.",
    iconComponent: Zap
  },
}

export const getServiceBySlug = (slug: string): ServiceData | undefined => {
  return servicesData[slug]
}

export const getAllServices = (): ServiceData[] => {
  return Object.values(servicesData)
}

// Get serializable version (without icon component) for client components
export const getServiceBySlugSerializable = (slug: string): ServiceDataBase | undefined => {
  const service = servicesData[slug]
  if (!service) return undefined
  const { iconComponent, ...rest } = service
  return rest
}

export const getAllServicesSerializable = (): ServiceDataBase[] => {
  return Object.values(servicesData).map(({ iconComponent, ...rest }) => rest)
}

export const getRelatedServices = (slug: string): ServiceData[] => {
  const service = servicesData[slug]
  if (!service) return []
  return service.relatedServices
    .map(relatedSlug => servicesData[relatedSlug])
    .filter(Boolean) as ServiceData[]
}

export const getRelatedServicesSerializable = (slug: string): ServiceDataBase[] => {
  const service = servicesData[slug]
  if (!service) return []
  return service.relatedServices
    .map(relatedSlug => servicesData[relatedSlug])
    .filter(Boolean)
    .map(({ iconComponent, ...rest }) => rest) as ServiceDataBase[]
}
