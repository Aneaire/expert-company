export type ReviewProvider = 'google' | 'yelp' | 'facebook'

export type ReviewCategory = 'homepage' | 'marketing' | 'staffing' | 'software-development' | 'transformation'

export interface Review {
  name: string
  company: string
  quote: string
  rating: number
  provider: ReviewProvider
  categories: ReviewCategory[]
}

export const reviews: Review[] = [
  // ── Homepage featured ──
  {
    name: "Michael Turner",
    company: "Growth Partners LLC",
    quote: "We've been working with Expert Solution Outsourcing for several months now, and I can confidently say they've been one of the best decisions we've made. Their team is extremely professional, responsive, and proactive — they don't just execute tasks, they think strategically and suggest improvements.",
    rating: 5,
    provider: "google",
    categories: ["homepage"],
  },
  {
    name: "Mark Thompson",
    company: "Apex Ventures",
    quote: "I've worked with multiple agencies and outsourcing companies over the years, and Expert Solution Outsourcing is easily one of the best. They are results-driven, organized, and highly responsive. You're not just hiring a service — you're gaining a team that genuinely wants to see your business succeed.",
    rating: 5,
    provider: "yelp",
    categories: ["homepage"],
  },
  {
    name: "Laura Jenkins",
    company: "Pinnacle Group",
    quote: "Working with Expert Solution Outsourcing has been a game changer for us. They helped us build a more structured and efficient operation while also improving our marketing performance. It's rare to find a partner that can handle both operational support and revenue growth.",
    rating: 5,
    provider: "facebook",
    categories: ["homepage"],
  },
  {
    name: "Hannah Price",
    company: "Bright Path Media",
    quote: "What stood out to me is how personalized their approach is. They didn't just offer a standard package — they built a solution based on our needs. They've helped us improve efficiency, reduce workload, and increase revenue. It's rare to find a company that actually listens and delivers.",
    rating: 5,
    provider: "google",
    categories: ["homepage"],
  },
  {
    name: "Ryan Cooper",
    company: "Velocity Inc.",
    quote: "They are more than just an outsourcing company — they are a true growth partner. Every recommendation they've made has been practical and effective. We've seen improvements in efficiency, lead generation, and overall performance. I highly recommend them to any business looking to scale.",
    rating: 5,
    provider: "yelp",
    categories: ["homepage"],
  },
  {
    name: "Rachel Kim",
    company: "Nova Digital",
    quote: "The biggest difference I noticed is how proactive they are. They don't wait for instructions — they come in with ideas, strategies, and improvements. They helped us streamline our operations and improve our marketing efforts at the same time.",
    rating: 5,
    provider: "facebook",
    categories: ["homepage"],
  },

  // ── Digital Marketing (GrowthEngine) ──
  {
    name: "Amanda Brooks",
    company: "Sunburst Marketing",
    quote: "They helped us with SEO, paid ads, and funnel optimization, and the results have been impressive. Our website traffic increased, and more importantly, our leads became more consistent and higher quality. Their reporting is transparent, and they truly care about your success.",
    rating: 5,
    provider: "google",
    categories: ["marketing"],
  },
  {
    name: "Daniel Reyes",
    company: "Peak Performance Co.",
    quote: "They stepped in, cleaned up our CRM, set up automation workflows, and optimized our paid ads campaigns. Within a couple of months, our cost per lead dropped significantly, and conversions improved. Their team combines technical skills with real business understanding.",
    rating: 5,
    provider: "yelp",
    categories: ["marketing"],
  },
  {
    name: "Emily Foster",
    company: "Horizon Strategies",
    quote: "They helped us improve our marketing strategy, optimize our funnels, and implement better follow-up systems. We've seen steady growth since working with them. The level of professionalism and quality of work from this team is outstanding.",
    rating: 5,
    provider: "facebook",
    categories: ["marketing"],
  },
  {
    name: "Jonathan Cruz",
    company: "Elevate Digital",
    quote: "We needed help with lead generation and follow-up systems, and they were able to build everything from the ground up. They set up automation, improved our CRM, and optimized our ad campaigns. The difference in performance was noticeable almost immediately.",
    rating: 5,
    provider: "google",
    categories: ["marketing"],
  },
  {
    name: "Brandon Scott",
    company: "TrueNorth Agency",
    quote: "They truly understand what it takes to scale a business. We've seen improvements not just in lead generation, but also in how we manage and convert those leads. Their team is responsive, knowledgeable, and always willing to go the extra mile.",
    rating: 5,
    provider: "yelp",
    categories: ["marketing"],
  },

  // ── Global Staffing (TeamBolt) ──
  {
    name: "Jessica Morgan",
    company: "Stafford Solutions",
    quote: "We partnered with them primarily for recruitment and staffing, and the experience has been outstanding. Every candidate we interviewed was already well-aligned with our requirements, which saved us a lot of time. They also helped with onboarding and ongoing support.",
    rating: 5,
    provider: "google",
    categories: ["staffing"],
  },
  {
    name: "Eric Simmons",
    company: "RemoteFirst Inc.",
    quote: "We needed help building a remote team quickly, and Expert Solution Outsourcing made it happen. The quality of candidates was excellent, and the entire process was smooth from start to finish. They also provided ongoing support, which made managing the team much easier.",
    rating: 5,
    provider: "yelp",
    categories: ["staffing"],
  },
  {
    name: "Sarah Collins",
    company: "Streamline Corp.",
    quote: "We hired a virtual assistant and a marketing specialist, and both have exceeded expectations. The VA handles our daily operations flawlessly, while the marketing side helped us improve our lead generation significantly. It feels like we gained an entire team without the overhead.",
    rating: 5,
    provider: "facebook",
    categories: ["staffing"],
  },
  {
    name: "David Nguyen",
    company: "ScaleUp Partners",
    quote: "One of the biggest challenges in our business was scaling without increasing overhead too much. Expert Solution helped us solve that problem. They provided skilled team members who integrated seamlessly into our workflow. Communication is smooth, and the quality is consistently high.",
    rating: 5,
    provider: "google",
    categories: ["staffing"],
  },
  {
    name: "Olivia Bennett",
    company: "Greenfield Group",
    quote: "I was looking for a reliable partner to help us grow without having to hire a large in-house team. They provided skilled professionals who integrated seamlessly into our workflow. The transition was smooth, and the results have been consistent.",
    rating: 5,
    provider: "yelp",
    categories: ["staffing"],
  },
  {
    name: "Christopher Adams",
    company: "Allied Operations",
    quote: "We brought them in to help us scale our operations without sacrificing quality, and they absolutely delivered. What really impressed me was how quickly their team adapted to our processes. Within a couple of weeks, it felt like they had been part of our company for years.",
    rating: 5,
    provider: "facebook",
    categories: ["staffing"],
  },

  // ── Software Development (BuildForge) ──
  {
    name: "Sophia Nguyen",
    company: "TechBridge Labs",
    quote: "The team is very knowledgeable and easy to work with. They understand both the technical and business side, which makes a big difference. They helped us improve our processes and get better results from our development efforts.",
    rating: 5,
    provider: "google",
    categories: ["software-development"],
  },
  {
    name: "Melissa Grant",
    company: "InnovateTech",
    quote: "I've worked with a few outsourcing providers before, but none have been as organized and reliable. Their communication is excellent, and they always keep us updated on progress. They truly understand how to build and ship great software.",
    rating: 5,
    provider: "yelp",
    categories: ["software-development"],
  },
  {
    name: "Brian Lee",
    company: "Digital Systems Co.",
    quote: "Expert Solution Outsourcing is organized, reliable, and very easy to work with. They helped us automate several parts of our business, including lead follow-ups, email campaigns, and CRM integration. The level of detail and expertise they bring is impressive.",
    rating: 5,
    provider: "facebook",
    categories: ["software-development"],
  },
  {
    name: "Kevin Ramirez",
    company: "Adaptive Tech",
    quote: "What I like most is their ability to adapt. As our business grew, our needs changed, and they were able to adjust quickly. They've supported us in multiple areas including development, admin, and automation. It's been a smooth and productive partnership.",
    rating: 5,
    provider: "google",
    categories: ["software-development"],
  },

  // ── Business Transformation (OPS Architect) ──
  {
    name: "Kevin Patel",
    company: "Fortis Operations",
    quote: "Our company needed a reliable outsourcing partner for customer support and back-office operations, and they delivered beyond expectations. We've seen improvements in response time, customer satisfaction, and overall workflow efficiency.",
    rating: 5,
    provider: "google",
    categories: ["transformation"],
  },
  {
    name: "Stephanie Walker",
    company: "Summit Business Group",
    quote: "We hired them for customer support and back-office tasks, and the improvement in our operations has been significant. Our internal team now has more time to focus on higher-level work. They are dependable, professional, and easy to work with.",
    rating: 5,
    provider: "yelp",
    categories: ["transformation"],
  },
  {
    name: "Robert Hughes",
    company: "ClearPath Solutions",
    quote: "We were struggling with managing multiple aspects of our business — marketing, admin, and customer service — all at once. They implemented systems, assigned skilled team members, and made everything more organized. Now we have better visibility and smoother operations.",
    rating: 5,
    provider: "facebook",
    categories: ["transformation"],
  },
  {
    name: "Anthony Delgado",
    company: "Precision Ops",
    quote: "One of the best things about Expert Solution Outsourcing is how easy they make everything. They take complex processes and simplify them. We worked with them on automation and CRM integration, and it has made a huge difference in how we manage leads and customers.",
    rating: 5,
    provider: "google",
    categories: ["transformation"],
  },
  {
    name: "Nicole Ramirez",
    company: "NextLevel Consulting",
    quote: "They really took the time to understand our goals and created a customized approach instead of offering a generic solution. We now have a solid system for lead generation, follow-ups, and customer management — something we struggled with for a long time.",
    rating: 5,
    provider: "yelp",
    categories: ["transformation"],
  },
  {
    name: "Vanessa Torres",
    company: "CoreBridge Partners",
    quote: "Our business has become much more organized since working with them. They helped us implement better systems, improve communication, and streamline our processes. I appreciate how committed they are to delivering results.",
    rating: 5,
    provider: "facebook",
    categories: ["transformation"],
  },

  // ── General / multi-use ──
  {
    name: "Grace Mitchell",
    company: "Sterling & Co.",
    quote: "I've been very impressed with the level of service and professionalism. They are reliable, consistent, and always deliver high-quality work. Working with them has allowed us to focus on growth while they handle the operational side of things.",
    rating: 5,
    provider: "google",
    categories: ["homepage", "transformation"],
  },
  {
    name: "Jason Parker",
    company: "Foundation Group",
    quote: "Expert Solution Outsourcing helped us bring structure and consistency to our operations. They provided the right people, the right systems, and the right support. It's been a great investment for our business.",
    rating: 5,
    provider: "yelp",
    categories: ["homepage", "staffing"],
  },
  {
    name: "Chloe Sanders",
    company: "Catalyst Brands",
    quote: "They are professional, efficient, and results-driven. Everything we've worked on together has been well-executed and impactful. I appreciate their attention to detail and commitment to delivering quality work.",
    rating: 5,
    provider: "facebook",
    categories: ["homepage", "marketing"],
  },
]

export function getReviewsByCategory(category: ReviewCategory): Review[] {
  return reviews.filter(r => r.categories.includes(category))
}

export function getHomepageReviews(): Review[] {
  return getReviewsByCategory('homepage')
}

export function getServiceReviews(slug: string): Review[] {
  return getReviewsByCategory(slug as ReviewCategory)
}
