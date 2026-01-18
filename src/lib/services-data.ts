import { TrendingUp, Users, Code, Search, Zap, ShoppingCart, LucideIcon } from "lucide-react"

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
  seo: Search,
  transformation: Zap,
  ecommerce: ShoppingCart,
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
    relatedServices: ["seo", "ecommerce", "software-development"],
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
    relatedServices: ["transformation", "software-development", "ecommerce"],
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
    relatedServices: ["seo", "ecommerce", "marketing"],
    keywords: ["software development agency", "mobile app development", "iOS app development", "Android app development", "React Native development", "Flutter development", "web application development", "custom software solutions", "cross-platform apps"],
    metaDescription: "Expert software development with 1,500+ applications built. Custom web, iOS, Android & cross-platform mobile solutions. 25+ developers delivering high-performance software.",
    iconComponent: Code
  },
  seo: {
    slug: "seo",
    title: "SEO Services",
    framework: "SEO Checkmate™",
    tagline: "Dominate Search Rankings with Strategic SEO",
    description: "732 websites optimized with 300+ Page #1 rankings. Comprehensive on-page, technical, and off-page SEO strategies.",
    longDescription: "SEO Checkmate™ is our proven methodology for achieving and maintaining top search rankings. We've optimized 732 websites, securing over 300 Page #1 rankings on Google. Our comprehensive approach covers technical SEO, content strategy, link building, and local SEO—all backed by data-driven insights and continuous optimization.",
    icon: "🔍",
    gradient: "from-orange-500 to-red-500",
    shadowColor: "rgba(249, 115, 22, 0.5)",
    stats: "300+ #1 Rankings",
    statValue: 300,
    statSuffix: "+ #1 Rankings",
    features: [
      "Technical SEO Audits & Fixes",
      "Content Strategy & Optimization",
      "Strategic Link Building",
      "Local SEO & Google Business",
      "Analytics & Performance Reporting",
      "Keyword Research & Mapping",
      "Competitor Analysis",
      "Schema Markup Implementation"
    ],
    benefits: [
      "300+ keywords ranked #1 on Google",
      "732 websites successfully optimized",
      "Organic traffic growth of 150%+ average",
      "Long-term sustainable rankings",
      "Transparent monthly reporting"
    ],
    process: [
      {
        step: "01",
        title: "Comprehensive Audit",
        description: "We analyze your website's technical health, content quality, backlink profile, and competitive landscape to identify opportunities."
      },
      {
        step: "02",
        title: "Strategy Development",
        description: "Based on audit findings, we create a prioritized SEO roadmap targeting high-impact keywords and addressing technical issues."
      },
      {
        step: "03",
        title: "Implementation",
        description: "Our team executes on-page optimizations, content improvements, technical fixes, and begins strategic link building campaigns."
      },
      {
        step: "04",
        title: "Monitor & Refine",
        description: "We continuously track rankings, traffic, and conversions, refining strategies based on performance data and algorithm updates."
      }
    ],
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer: "SEO is a long-term investment. Initial improvements are often visible within 3-4 months, with significant results typically appearing at 6-12 months. We focus on sustainable strategies that build lasting organic visibility."
      },
      {
        question: "What's included in a technical SEO audit?",
        answer: "Our audits cover site speed, mobile-friendliness, crawlability, indexation issues, URL structure, internal linking, schema markup, Core Web Vitals, and security. You receive a detailed report with prioritized recommendations."
      },
      {
        question: "Do you guarantee #1 rankings?",
        answer: "No ethical SEO provider can guarantee specific rankings as search algorithms are complex and constantly evolving. However, our 300+ #1 rankings demonstrate our proven ability to achieve top positions through best practices."
      },
      {
        question: "What's your approach to link building?",
        answer: "We focus on quality over quantity, building links through digital PR, content marketing, guest posting on relevant publications, and earning natural links through valuable content. We never use black-hat tactics."
      },
      {
        question: "How do you handle Google algorithm updates?",
        answer: "Our SEO Checkmate™ methodology is built on Google's guidelines and best practices, making sites resilient to updates. We monitor algorithm changes closely and proactively adjust strategies when needed."
      }
    ],
    relatedServices: ["marketing", "software-development", "ecommerce"],
    keywords: ["SEO agency", "search engine optimization", "technical SEO", "local SEO", "link building", "keyword research", "on-page SEO", "organic traffic growth"],
    metaDescription: "Achieve #1 rankings with expert SEO services. 732 websites optimized, 300+ Page #1 rankings. Comprehensive technical, on-page & off-page SEO strategies that drive organic growth.",
    iconComponent: Search
  },
  transformation: {
    slug: "transformation",
    title: "Business Transformation",
    framework: "OPS Architect™",
    tagline: "Streamline Operations and Accelerate Growth",
    description: "147+ businesses transformed with 1,000+ hours saved monthly. Process automation, SAP integration, and workflow optimization.",
    longDescription: "OPS Architect™ transforms how your business operates. We've helped 147+ companies streamline their operations, saving over 1,000 hours monthly through intelligent automation and optimized workflows. From SAP integrations to custom process automation, we identify bottlenecks and implement solutions that drive efficiency and scalability.",
    icon: "⚡",
    gradient: "from-indigo-500 to-purple-500",
    shadowColor: "rgba(99, 102, 241, 0.5)",
    stats: "147+ Transformed",
    statValue: 147,
    statSuffix: "+ Transformed",
    features: [
      "Process Automation & RPA",
      "Custom Workflow Design",
      "System Integration (SAP, ERP)",
      "Change Management Support",
      "Performance Metrics & KPIs",
      "Digital Transformation Strategy",
      "Legacy System Modernization",
      "Business Process Optimization"
    ],
    benefits: [
      "1,000+ hours saved monthly on average",
      "147+ successful transformations",
      "Reduced operational costs by 40%+",
      "Improved accuracy and compliance",
      "Scalable processes for growth"
    ],
    process: [
      {
        step: "01",
        title: "Process Discovery",
        description: "We map your current operations, identify inefficiencies, and document pain points through stakeholder interviews and workflow analysis."
      },
      {
        step: "02",
        title: "Solution Design",
        description: "Our architects design optimized processes and automation solutions tailored to your specific business needs and technology environment."
      },
      {
        step: "03",
        title: "Implementation",
        description: "We build and deploy automation, integrate systems, and implement new workflows with minimal disruption to ongoing operations."
      },
      {
        step: "04",
        title: "Optimization & Training",
        description: "We train your team, monitor performance, and continuously refine processes to maximize ROI and ensure long-term success."
      }
    ],
    faqs: [
      {
        question: "What types of processes can you automate?",
        answer: "We automate a wide range of processes including data entry, invoice processing, reporting, customer onboarding, HR tasks, inventory management, and custom workflows. If it's repetitive and rule-based, we can likely automate it."
      },
      {
        question: "How much time and money can automation really save?",
        answer: "Our clients average 1,000+ hours saved monthly and 40%+ reduction in operational costs. Specific savings depend on your current processes, but we provide detailed ROI projections before any project begins."
      },
      {
        question: "Do you work with existing systems like SAP?",
        answer: "Absolutely. We specialize in integrating with enterprise systems including SAP, Oracle, Salesforce, Microsoft Dynamics, and custom ERP solutions. We work within your existing technology ecosystem."
      },
      {
        question: "How long does a typical transformation project take?",
        answer: "Project duration varies based on scope. Quick-win automations can be deployed in 4-6 weeks, while comprehensive transformations typically take 3-6 months. We phase projects to deliver value incrementally."
      },
      {
        question: "How do you handle change management?",
        answer: "Successful transformation requires people buy-in. We include change management in every project, providing training, documentation, and stakeholder communication to ensure smooth adoption."
      }
    ],
    relatedServices: ["staffing", "software-development", "ecommerce"],
    keywords: ["business process automation", "digital transformation", "SAP integration", "workflow optimization", "RPA implementation", "operational efficiency", "process improvement", "business consulting"],
    metaDescription: "Transform your operations with OPS Architect™. 147+ businesses transformed, 1,000+ hours saved monthly. Expert process automation, SAP integration & workflow optimization.",
    iconComponent: Zap
  },
  ecommerce: {
    slug: "ecommerce",
    title: "E-commerce Solutions",
    framework: "EcomAscend™",
    tagline: "Scale Your E-commerce Business to New Heights",
    description: "120 e-commerce brands scaled. From $4,500 to $180,000 in 5 months. Shopify, Amazon, ads management, and CRO.",
    longDescription: "EcomAscend™ is our comprehensive e-commerce growth system. We've scaled 120+ brands, with proven results like taking one client from $4,500 to $180,000 monthly revenue in just 5 months. Our full-service approach covers platform setup, product optimization, conversion rate optimization, ads management, and multi-channel expansion.",
    icon: "🚀",
    gradient: "from-emerald-500 to-pink-500",
    shadowColor: "rgba(236, 72, 153, 0.5)",
    stats: "$4.5K→$180K",
    statValue: 180,
    statSuffix: "K Growth",
    features: [
      "Shopify & E-commerce Platform Setup",
      "Product Listing Optimization",
      "Conversion Rate Optimization (CRO)",
      "Amazon Marketplace Management",
      "E-commerce PPC & Ads Management",
      "Inventory & Order Management",
      "Multi-Channel Selling Strategy",
      "Customer Journey Optimization"
    ],
    benefits: [
      "120+ e-commerce brands scaled",
      "40x revenue growth achieved",
      "Average 3x conversion rate improvement",
      "Multi-platform expertise (Shopify, Amazon, etc.)",
      "End-to-end e-commerce support"
    ],
    process: [
      {
        step: "01",
        title: "Store Audit & Strategy",
        description: "We analyze your current store, products, and market position to identify quick wins and develop a comprehensive growth strategy."
      },
      {
        step: "02",
        title: "Optimization & Setup",
        description: "We optimize your store for conversions, improve product listings, set up tracking, and ensure your foundation is ready for scale."
      },
      {
        step: "03",
        title: "Traffic & Acquisition",
        description: "We launch targeted advertising campaigns, optimize for conversions, and implement strategies to drive qualified traffic to your store."
      },
      {
        step: "04",
        title: "Scale & Expand",
        description: "Once profitable, we scale ad spend, expand to new channels (Amazon, social commerce), and optimize for long-term sustainable growth."
      }
    ],
    faqs: [
      {
        question: "What e-commerce platforms do you work with?",
        answer: "We're experts in Shopify, WooCommerce, BigCommerce, and Amazon. We also help with social commerce on TikTok Shop and Instagram Shopping. We'll recommend the best platform for your specific needs."
      },
      {
        question: "How did you achieve $4.5K to $180K growth?",
        answer: "Through our EcomAscend™ methodology: we optimized the store for conversions, launched strategic Facebook and Google ads, implemented email marketing, and scaled ad spend as ROAS improved—all within 5 months."
      },
      {
        question: "Do you help with Amazon selling?",
        answer: "Yes, we provide full Amazon services including listing optimization, PPC management, brand registry, A+ content, and review management. We've helped many brands succeed on Amazon marketplace."
      },
      {
        question: "What's your approach to conversion rate optimization?",
        answer: "We use data-driven CRO: analyzing user behavior, running A/B tests, optimizing checkout flows, improving product pages, and implementing trust signals. Average improvement is 3x for our clients."
      },
      {
        question: "Can you help with product sourcing or fulfillment?",
        answer: "While we focus on growth and marketing, we can connect you with trusted fulfillment partners and provide guidance on product sourcing strategies. Our network includes 3PL providers and sourcing agents."
      }
    ],
    relatedServices: ["marketing", "software-development", "seo"],
    keywords: ["e-commerce agency", "Shopify experts", "Amazon FBA management", "e-commerce growth", "conversion optimization", "online store marketing", "e-commerce consulting", "DTC brand growth"],
    metaDescription: "Scale your e-commerce business with EcomAscend™. 120+ brands scaled, $4.5K to $180K growth proven. Expert Shopify, Amazon & CRO services for sustainable e-commerce growth.",
    iconComponent: ShoppingCart
  }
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
