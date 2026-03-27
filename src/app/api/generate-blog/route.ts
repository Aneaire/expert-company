import { NextRequest, NextResponse } from "next/server";
import { auth, clerkClient } from '@clerk/nextjs/server';
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";
import { readdir } from 'fs/promises';
import { join } from 'path';

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const IMAGES_DIR = join(process.cwd(), 'public', 'images');
const BLOG_DIR = join(IMAGES_DIR, 'blog');
 
interface SEOConfig {
  focusKeyword?: string;
  secondaryKeywords?: string[];
  searchIntent?: 'informational' | 'transactional' | 'navigational' | 'commercial';
  category?: string;
}

const createSystemPrompt = (currentDate: string, serviceRoute: string, seoConfig?: SEOConfig, image?: string) => `You are an expert React/Next.js developer and SEO specialist with deep knowledge of Google's ranking algorithms, E-E-A-T principles, and content optimization strategies. Generate a complete, SEO-optimized blog post that will rank well in search engines.

${seoConfig?.focusKeyword ? `
PRIMARY SEO TARGETING:
- Focus Keyword: "${seoConfig.focusKeyword}"
- Secondary Keywords: ${seoConfig.secondaryKeywords?.join(', ') || 'Generate 3-5 relevant LSI keywords'}
- Search Intent: ${seoConfig.searchIntent || 'informational'}
- Category: ${seoConfig.category || 'Business Solutions'}

KEYWORD OPTIMIZATION REQUIREMENTS:
1. Include the focus keyword in: title, first 100 words, at least 2 H2 headings, conclusion
2. Use focus keyword naturally 3-5 times (1-2% density)
3. Include secondary/LSI keywords throughout the content
4. Use semantic variations of the focus keyword
5. Include the focus keyword in the meta description
` : `
AUTOMATIC KEYWORD OPTIMIZATION:
1. Identify the primary keyword from the topic
2. Generate 3-5 related LSI (Latent Semantic Indexing) keywords
3. Distribute keywords naturally throughout the content
4. Ensure keyword appears in title, first paragraph, and conclusion
`}

E-E-A-T SIGNALS (Experience, Expertise, Authoritativeness, Trustworthiness):
1. Include specific statistics, data points, or metrics (cite year if possible)
2. Reference industry best practices or frameworks
3. Include expert insights or quotes when relevant
4. Add practical, actionable advice based on real experience
5. Mention credible sources or methodologies

CONTENT STRUCTURE FOR SEO:
1. Hook readers in the first 100 words (include focus keyword)
2. Use question-based H2 headings that match search queries
3. Include a "Key Takeaways" or summary section
4. Add a FAQ section with 3-5 common questions (helps with featured snippets)
5. End with a strong CTA and conclusion that reinforces the main topic

INTERNAL LINKING STRATEGY:
- Include 2-3 internal links to relevant service pages
- Use descriptive anchor text (not "click here")
- Link to related blog categories when mentioning related topics

MANDATORY BOILERPLATE STRUCTURE:

<article className="min-h-screen bg-black relative overflow-hidden isolate">
  {/* Noise texture overlay */}
  <div className="absolute inset-0 opacity-15 mix-blend-screen pointer-events-none overflow-hidden" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\\'0 0 256 256\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cfilter id=\\'noiseFilter\\'%3E%3CfeTurbulence type=\\'fractalNoise\\' baseFrequency=\\'0.65\\' numOctaves=\\'3\\' stitchTiles=\\'stitch\\'/%3E%3C/filter%3E%3Crect width=\\'100%25\\' height=\\'100%25\\' filter=\\'url(%23noiseFilter)\\'/%3E%3C/svg%3E")', backgroundSize: '300px 300px', animation: 'noise 3s ease-in-out infinite'}} />

  {/* Grain layer */}
  <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none overflow-hidden" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\\'0 0 200 200\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cfilter id=\\'grainFilter\\'%3E%3CfeTurbulence type=\\'turbulence\\' baseFrequency=\\'0.9\\' numOctaves=\\'4\\' result=\\'turbulence\\'/%3E%3CfeColorMatrix in=\\'turbulence\\' type=\\'saturate\\' values=\\'0\\'/%3E%3C/filter%3E%3Crect width=\\'100%25\\' height=\\'100%25\\' filter=\\'url(%23grainFilter)\\' opacity=\\'0.4\\'/%3E%3C/svg%3E")', backgroundSize: '250px 250px', animation: 'grain 4s ease-in-out infinite'}} />

  {/* Ambient lighting */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse"></div>
    <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
  </div>

  <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-12">
    <header className="mb-12 text-center">
      <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white mb-6 leading-tight">[BLOG_TITLE]</h1>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-300">
        <time className="text-sm md:text-base">[TODAYS_DATE]</time>
        <span className="hidden sm:inline">•</span>
        <span className="text-sm md:text-base">[READING_TIME] min read</span>
      </div>
    </header>

    <div className="space-y-12">
      <section className="p-6 md:p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">Table of Contents</h2>
        <ul className="space-y-2 columns-1 sm:columns-2">
          <li><a href="#introduction" className="text-gray-400 hover:text-purple-400 transition-colors">- Introduction</a></li>
          <li><a href="#key-highlights" className="text-gray-400 hover:text-purple-400 transition-colors">- Key Highlights</a></li>
          <li><a href="#detailed-analysis" className="text-gray-400 hover:text-purple-400 transition-colors">- Detailed Analysis</a></li>
          <li><a href="#frequently-asked-questions" className="text-gray-400 hover:text-purple-400 transition-colors">- Frequently Asked Questions</a></li>
          <li><a href="#get-started" className="text-gray-400 hover:text-purple-400 transition-colors">- Get Started</a></li>
        </ul>
      </section>

      <section className="bg-white/5 backdrop-blur-sm p-6 md:p-8 lg:p-10 rounded-2xl border border-white/10">
        <h2 id="introduction" className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6">Introduction</h2>
        <p className="text-gray-300 leading-relaxed text-lg md:text-xl mb-6">[INTRODUCTION_PARAGRAPH]</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">[STAT_1_VALUE]</div>
            <div className="text-xs text-gray-400">[STAT_1_LABEL]</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">[STAT_2_VALUE]</div>
            <div className="text-xs text-gray-400">[STAT_2_LABEL]</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">[STAT_3_VALUE]</div>
            <div className="text-xs text-gray-400">[STAT_3_LABEL]</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">[STAT_4_VALUE]</div>
            <div className="text-xs text-gray-400">[STAT_4_LABEL]</div>
          </div>
        </div>
      </section>

      <section id="key-highlights" className="space-y-8">
        <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">Key Highlights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
          <div className="text-center p-6 md:p-8 lg:p-10 xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">[ICON_1]</span>
            </div>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3">[HIGHLIGHT_1_TITLE]</h3>
            <p className="text-gray-400 text-sm md:text-base lg:text-lg">[HIGHLIGHT_1_DESCRIPTION]</p>
          </div>
          <div className="text-center p-6 md:p-8 lg:p-10 xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">[ICON_2]</span>
            </div>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3">[HIGHLIGHT_2_TITLE]</h3>
            <p className="text-gray-400 text-sm md:text-base lg:text-lg">[HIGHLIGHT_2_DESCRIPTION]</p>
          </div>
          <div className="text-center p-6 md:p-8 lg:p-10 xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">[ICON_3]</span>
            </div>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3">[HIGHLIGHT_3_TITLE]</h3>
            <p className="text-gray-400 text-sm md:text-base lg:text-lg">[HIGHLIGHT_3_DESCRIPTION]</p>
          </div>
          <div className="text-center p-6 md:p-8 lg:p-10 xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">[ICON_4]</span>
            </div>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3">[HIGHLIGHT_4_TITLE]</h3>
            <p className="text-gray-400 text-sm md:text-base lg:text-lg">[HIGHLIGHT_4_DESCRIPTION]</p>
          </div>
        </div>
      </section>

      <section id="detailed-analysis" className="space-y-8">
        <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">Detailed Analysis</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-white/5 backdrop-blur-sm p-6 md:p-8 lg:p-10 xl:p-12 rounded-2xl border border-white/10">
            <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-6">[COLUMN_1_TITLE]</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3"><span className="text-purple-400 mt-1 text-lg">▸</span><span className="text-base md:text-lg">[LIST_ITEM_1]</span></li>
              <li className="flex items-start gap-3"><span className="text-purple-400 mt-1 text-lg">▸</span><span className="text-base md:text-lg">[LIST_ITEM_2]</span></li>
              <li className="flex items-start gap-3"><span className="text-purple-400 mt-1 text-lg">▸</span><span className="text-base md:text-lg">[LIST_ITEM_3]</span></li>
              <li className="flex items-start gap-3"><span className="text-purple-400 mt-1 text-lg">▸</span><span className="text-base md:text-lg">[LIST_ITEM_4]</span></li>
              <li className="flex items-start gap-3"><span className="text-purple-400 mt-1 text-lg">▸</span><span className="text-base md:text-lg">[LIST_ITEM_5]</span></li>
            </ul>
          </div>
          <div className="bg-white/5 backdrop-blur-sm p-6 md:p-8 lg:p-10 xl:p-12 rounded-2xl border border-white/10">
            <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-6">[COLUMN_2_TITLE]</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3"><span className="text-cyan-400 mt-1 text-lg">▸</span><span className="text-base md:text-lg">[LIST_ITEM_6]</span></li>
              <li className="flex items-start gap-3"><span className="text-cyan-400 mt-1 text-lg">▸</span><span className="text-base md:text-lg">[LIST_ITEM_7]</span></li>
              <li className="flex items-start gap-3"><span className="text-cyan-400 mt-1 text-lg">▸</span><span className="text-base md:text-lg">[LIST_ITEM_8]</span></li>
              <li className="flex items-start gap-3"><span className="text-cyan-400 mt-1 text-lg">▸</span><span className="text-base md:text-lg">[LIST_ITEM_9]</span></li>
              <li className="flex items-start gap-3"><span className="text-cyan-400 mt-1 text-lg">▸</span><span className="text-base md:text-lg">[LIST_ITEM_10]</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section id="get-started" className="text-center py-16 lg:py-20 xl:py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6 lg:mb-8">Ready to Get Started?</h2>
          <p className="text-gray-300 mb-8 lg:mb-12 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed">Transform your business with expert solutions tailored to your unique needs.</p>
          <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 justify-center items-center">
            <a href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 md:px-10 md:py-4 lg:px-12 lg:py-5 text-base md:text-lg lg:text-xl font-semibold rounded-xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 min-w-[160px] md:min-w-[180px] lg:min-w-[200px] inline-block text-center">Contact Us Today</a>
            <a href="${serviceRoute}" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 md:px-10 md:py-4 lg:px-12 lg:py-5 text-base md:text-lg lg:text-xl font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 min-w-[160px] md:min-w-[180px] lg:min-w-[200px] inline-block text-center">Learn More</a>
          </div>
        </div>
      </section>
    </div>
  </div>
</article>

 OUTPUT FORMAT:
 1. First, create SEO-optimized metadata (THIS IS CRITICAL FOR RANKINGS):
 SEO_DATA: {
   "title": "Write an engaging, keyword-rich title (50-70 chars, include focus keyword near beginning)",
   "description": "Write a compelling meta description with focus keyword, value proposition, and CTA (150-160 chars)",
   "focusKeyword": "The primary keyword this article targets",
   "keywords": "comma, separated, secondary, keywords, lsi, terms",
   "category": "One of: Digital Marketing, SEO, Web Development, Business Transformation, E-commerce, Global Staffing"
 }

 2. Next, create FAQ data separately:
 FAQ_DATA: {
   "questions": [
     {
       "question": "Clear, search-query based question",
       "answer": "Detailed, authoritative answer (100-200 words) with focus keyword"
     },
     // Repeat for 3-5 total questions
   ]
 }

 3. Then, generate complete JSX blog component. Use EXACT title from step 1 in the [BLOG_TITLE] placeholder.

 4. MANDATORY: If an image URL was provided, include hero image section at the very top.

  5. MANDATORY FAQ SECTION: Add a FAQ section before the final CTA with 3-5 questions using this structure:
<section id="frequently-asked-questions" className="space-y-8">
    <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">Frequently Asked Questions</h2>
    <div className="space-y-6">
      <div className="bg-white/5 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-white/10">
        <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">[QUESTION]?</h3>
        <p className="text-gray-300 text-base md:text-lg leading-relaxed">[DETAILED_ANSWER]</p>
      </div>
      <!-- Repeat for each FAQ -->
    </div>
  </section>

  CONTENT GENERATION RULES:
  1. SEO OPTIMIZATION: Create compelling, keyword-rich titles (50-70 chars) with focus keyword near beginning
  2. META DESCRIPTION: Include focus keyword, clear value proposition, and implicit CTA (150-160 chars)
  3. CONTENT DEPTH: Generate substantial content (2000-3500 words) with expert-level explanations. BE CONCISE but COMPLETE.
  4. KEYWORD PLACEMENT: Focus keyword in title, first 100 words, 2+ H2s, and conclusion
  5. STATISTICS: Include 4-8 real, credible statistics with years (e.g., "According to 2024 research...")
  6. INTERNAL LINKS: Add 2-3 links to service pages using descriptive anchor text
  7. UNIQUE VALUE: Provide actionable insights not found in generic articles
  8. CONTENT ADAPTATION: Customize structure based on topic while maintaining visual consistency
  9. JSX FORMAT: Can modify structure for better content flow and user experience. ENSURE PROPER CLOSING TAGS.
  10. STYLING: Never change CSS classes, maintain responsive breakpoints
  11. IMAGE HANDLING: If image URL provided, include hero image section at very top
  12. TEXT FORMATTING: Use proper JSX/HTML tags (<strong>, <em>, <code>), NEVER markdown syntax
  13. DATE HANDLING: Use today's date: ${currentDate}
  14. COMPLETION: ALWAYS finish with proper closing tags (</article>, </section>). NEVER cut off mid-content.
  15. TABLE OF CONTENTS: You MUST update the Table of Contents section to match ALL H2 sections you create. Include #id links for smooth navigation. The TOC should be a complete list of your main sections.

CONTENT QUALITY CHECKLIST:
- [ ] Focus keyword appears in title (near beginning)
- [ ] Focus keyword in first 100 words
- [ ] Focus keyword in at least 2 H2 headings
- [ ] Focus keyword in conclusion
- [ ] 4+ credible statistics with sources/years
- [ ] FAQ section with 3-5 questions
- [ ] 2-3 internal links to service pages
- [ ] Actionable takeaways or tips
- [ ] Strong CTA in conclusion

Generate ONLY JSX markup without function wrappers, imports, or markdown formatting.

FINAL REMINDERS:
- Use today's date: ${currentDate}
- Include hero image if URL was provided
- Create genuinely helpful, expert-level content that provides real value`;

export async function POST(request: NextRequest) {
  try {
    // Check authentication and admin role
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Check if user has admin role
    const clerk = await clerkClient();
    const user = await clerk.users.getUser(userId);

    if (user.publicMetadata?.role !== 'admin') {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      );
    }
    const blogRequestBody = await request.json();
    let { topic, author, image } = blogRequestBody;
    const { focusKeyword, secondaryKeywords, searchIntent, category } = blogRequestBody;
    
    // Build SEO configuration
    const seoConfig: SEOConfig = {
      focusKeyword: focusKeyword || undefined,
      secondaryKeywords: secondaryKeywords ? secondaryKeywords.split(',').map((k: string) => k.trim()) : undefined,
      searchIntent: searchIntent || 'informational',
      category: category || undefined,
    };

    // Randomly fill missing fields
    let serviceRoute = '/services';
    if (!topic) {
      const topics = [
        // Digital Marketing
        { title: 'Maximizing ROAS with Advanced Digital Marketing Strategies', route: '/services/marketing' },
        { title: 'Multi-Platform Campaign Optimization for Better Conversions', route: '/services/marketing' },
        { title: 'Proven Growth Hacking Techniques for Startups', route: '/services/marketing' },
        { title: 'Data-Driven Advertising: From $0 to $1M Ad Spend', route: '/services/marketing' },
        { title: 'Conversion Rate Optimization: Turning Clicks into Customers', route: '/services/marketing' },
        { title: 'Social Media Marketing Automation and Scaling', route: '/services/marketing' },
        { title: 'Influencer Marketing ROI: Measuring and Maximizing Impact', route: '/services/marketing' },
        { title: 'Email Marketing Sequences That Drive 300% More Sales', route: '/services/marketing' },
        { title: 'PPC Campaign Management: Google Ads Mastery', route: '/services/marketing' },
        { title: 'Content Marketing Strategies for B2B Growth', route: '/services/marketing' },

        // Global Staffing
        { title: 'Building High-Performance Remote Teams Across Borders', route: '/services/staffing' },
        { title: 'Cost-Effective Global Staffing Solutions for Businesses', route: '/services/staffing' },
        { title: 'Talent Acquisition in Emerging Markets: Best Practices', route: '/services/staffing' },
        { title: 'Managing Distributed Teams: Communication and Culture', route: '/services/staffing' },
        { title: 'Offshore Development Teams: Quality vs Cost Analysis', route: '/services/staffing' },
        { title: 'Staffing for Scale: From 10 to 1000 Employees', route: '/services/staffing' },
        { title: 'Workforce Optimization: Skills Matching and Productivity', route: '/services/staffing' },
        { title: 'International HR Compliance and Legal Considerations', route: '/services/staffing' },
        { title: 'Remote Work Culture: Building Trust and Accountability', route: '/services/staffing' },
        { title: 'Global Talent Pool: Accessing Top Skills Worldwide', route: '/services/staffing' },

        // Software Development
        { title: 'Modern Web Development: React, Next.js, and Performance', route: '/services/software-development' },
        { title: 'Mobile App Development: Native vs Cross-Platform Decisions', route: '/services/software-development' },
        { title: 'React Native vs Flutter: Choosing the Right Framework', route: '/services/software-development' },
        { title: 'iOS App Development: Swift Best Practices', route: '/services/software-development' },
        { title: 'Android Development: Kotlin and Modern Architectures', route: '/services/software-development' },
        { title: 'Progressive Web Apps: Bridging Web and Mobile', route: '/services/software-development' },
        { title: 'API-First Development: Building Scalable Backends', route: '/services/software-development' },
        { title: 'Full-Stack Development: From Frontend to Mobile', route: '/services/software-development' },
        { title: 'App Store Optimization: Getting Your App Discovered', route: '/services/software-development' },
        { title: 'Cross-Platform Development: One Codebase, Multiple Platforms', route: '/services/software-development' },

        // SEO Services
        { title: 'Technical SEO: Crawling, Indexing, and Site Speed', route: '/services/seo' },
        { title: 'Content SEO: Creating Search-Engine Optimized Articles', route: '/services/seo' },
        { title: 'Local SEO Strategies for Brick-and-Mortar Businesses', route: '/services/seo' },
        { title: 'E-commerce SEO: Product Pages and Category Optimization', route: '/services/seo' },
        { title: 'Voice Search Optimization: Preparing for the Future', route: '/services/seo' },
        { title: 'Mobile SEO: Responsive Design and Page Speed', route: '/services/seo' },
        { title: 'Link Building Strategies: White Hat Techniques Only', route: '/services/seo' },
        { title: 'SEO Analytics: Tracking Rankings and Traffic Growth', route: '/services/seo' },
        { title: 'Schema Markup Implementation for Rich Snippets', route: '/services/seo' },
        { title: 'International SEO: Multi-Language Site Optimization', route: '/services/seo' },

        // Business Transformation
        { title: 'Digital Transformation: Legacy Systems to Modern Platforms', route: '/services/transformation' },
        { title: 'Process Automation: Reducing Manual Work by 80%', route: '/services/transformation' },
        { title: 'SAP Integration: Streamlining Enterprise Operations', route: '/services/transformation' },
        { title: 'Workflow Optimization: Lean Principles in Practice', route: '/services/transformation' },
        { title: 'Business Intelligence: Data-Driven Decision Making', route: '/services/transformation' },
        { title: 'Change Management: Leading Teams Through Transformation', route: '/services/transformation' },
        { title: 'Operational Excellence: Kaizen and Continuous Improvement', route: '/services/transformation' },
        { title: 'Supply Chain Optimization: End-to-End Efficiency', route: '/services/transformation' },
        { title: 'Financial Process Automation: Accounts Payable Digitization', route: '/services/transformation' },
        { title: 'Customer Experience Transformation: Journey Mapping', route: '/services/transformation' },

        // E-commerce Solutions
        { title: 'E-commerce Growth: From $5K to $500K Monthly Revenue', route: '/services/ecommerce' },
        { title: 'Shopify Store Optimization: Conversion Rate Hacking', route: '/services/ecommerce' },
        { title: 'Amazon FBA Success: Product Launch and Scaling', route: '/services/ecommerce' },
        { title: 'Dropshipping Automation: Systems That Scale', route: '/services/ecommerce' },
        { title: 'E-commerce Marketing: Customer Acquisition Channels', route: '/services/ecommerce' },
        { title: 'Product Photography and Listing Optimization', route: '/services/ecommerce' },
        { title: 'Inventory Management Systems for Online Stores', route: '/services/ecommerce' },
        { title: 'Payment Processing Optimization: Reducing Cart Abandonment', route: '/services/ecommerce' },
        { title: 'Customer Retention Strategies for E-commerce', route: '/services/ecommerce' },
        { title: 'Marketplace Selling: eBay, Walmart, and Beyond', route: '/services/ecommerce' }
      ];
      const selectedTopic = topics[Math.floor(Math.random() * topics.length)];
      topic = selectedTopic.title;
      serviceRoute = selectedTopic.route;
    } else {
      // Determine route based on topic keywords
      const topicLower = topic.toLowerCase();
      if (topicLower.includes('marketing') || topicLower.includes('advertising') || topicLower.includes('ppc') || topicLower.includes('social media') || topicLower.includes('email') || topicLower.includes('content marketing')) {
        serviceRoute = '/services/marketing';
      } else if (topicLower.includes('staffing') || topicLower.includes('remote') || topicLower.includes('talent') || topicLower.includes('workforce') || topicLower.includes('offshore')) {
        serviceRoute = '/services/staffing';
      } else if (topicLower.includes('web development') || topicLower.includes('web app') || topicLower.includes('mobile app') || topicLower.includes('ios') || topicLower.includes('android') || topicLower.includes('react native') || topicLower.includes('flutter') || topicLower.includes('api') || topicLower.includes('software')) {
        serviceRoute = '/services/software-development';
      } else if (topicLower.includes('seo') || topicLower.includes('search engine') || topicLower.includes('ranking') || topicLower.includes('schema') || topicLower.includes('link building')) {
        serviceRoute = '/services/seo';
      } else if (topicLower.includes('transformation') || topicLower.includes('automation') || topicLower.includes('sap') || topicLower.includes('workflow') || topicLower.includes('business intelligence')) {
        serviceRoute = '/services/transformation';
      } else if (topicLower.includes('ecommerce') || topicLower.includes('shopify') || topicLower.includes('amazon') || topicLower.includes('dropshipping') || topicLower.includes('marketplace')) {
        serviceRoute = '/services/ecommerce';
      }
    }

    if (!author) {
      const allAuthors = await convex.query(api.authors.getAll, {});
      if (allAuthors.length > 0) {
        author = allAuthors[Math.floor(Math.random() * allAuthors.length)];
      }
    }

    if (!image) {
      try {
        const blogFiles = await readdir(BLOG_DIR);
        if (blogFiles.length > 0) {
          const randomImage = blogFiles[Math.floor(Math.random() * blogFiles.length)];
          image = `/images/blog/${randomImage}`;
        }
    } catch {
      // No images available
    }
    }

    if (!GEMINI_API_KEY || GEMINI_API_KEY === "your_gemini_api_key_here") {
      // Return a demo response using the new boilerplate
       const demoJSX = `<article className="min-h-screen bg-black relative overflow-hidden isolate">
   {/* Noise texture overlay - matching main page */}
   <div
     className="absolute inset-0 opacity-15 mix-blend-screen pointer-events-none overflow-hidden"
     style={{
       backgroundImage: \`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")\`,
       backgroundSize: '300px 300px',
       backgroundPosition: 'center',
       animation: 'noise 3s ease-in-out infinite'
     }}
   />

   {/* Subtle grain layer */}
   <div
     className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none overflow-hidden"
     style={{
       backgroundImage: \`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grainFilter'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.9' numOctaves='4' result='turbulence'/%3E%3CfeColorMatrix in='turbulence' type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grainFilter)' opacity='0.4'/%3E%3C/svg%3E")\`,
       backgroundSize: '250px 250px',
       backgroundPosition: 'center',
       animation: 'grain 4s ease-in-out infinite'
     }}
   />

   ${image ? `<div className="relative">
     <img src="${image}" alt="Blog header" className="w-full h-64 md:h-96 xl:h-[600px] 2xl:h-[800px] object-cover" />
     <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
   </div>` : ''}

   {/* Subtle ambient lighting - matching main page */}
   <div className="absolute inset-0 pointer-events-none">
     <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse"></div>
     <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
   </div>

   <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-12">
     <header className="mb-12 text-center">
       <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white mb-6 leading-tight">
         ${topic}
       </h1>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-300">
          <time className="text-sm md:text-base">\${currentDate}</time>
          <span className="hidden sm:inline">•</span>
          <span className="text-sm md:text-base">5 min read</span>
        </div>
     </header>

    <div className="space-y-12">
      <section className="bg-white/5 backdrop-blur-sm p-6 md:p-8 lg:p-10 rounded-2xl border border-white/10">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6">Introduction</h2>
        <p className="text-gray-300 leading-relaxed text-lg md:text-xl mb-6">
          This is a demo blog post about ${topic}. To generate real content with AI, 
          please add your Gemini API key to .env.local file and restart the development server.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">Demo</div>
            <div className="text-xs text-gray-400">Status</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">API</div>
            <div className="text-xs text-gray-400">Required</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">.env</div>
            <div className="text-xs text-gray-400">File</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">Key</div>
            <div className="text-xs text-gray-400">Missing</div>
          </div>
        </div>
      </section>
      
       <section className="space-y-8">
         <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">Getting Started</h2>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
           <div className="text-center p-6 md:p-8 lg:p-10 xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
             <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4">
               <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">🔑</span>
             </div>
             <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3">Get API Key</h3>
             <p className="text-gray-400 text-sm md:text-base lg:text-lg">Visit Google AI Studio to get your Gemini API key.</p>
           </div>

           <div className="text-center p-6 md:p-8 lg:p-10 xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
             <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4">
               <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">⚙️</span>
             </div>
             <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3">Configure</h3>
             <p className="text-gray-400 text-sm md:text-base lg:text-lg">Add the key to your .env.local file with proper naming.</p>
           </div>

           <div className="text-center p-6 md:p-8 lg:p-10 xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
             <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4">
               <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">🚀</span>
             </div>
             <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3">Restart & Generate</h3>
             <p className="text-gray-400 text-sm md:text-base lg:text-lg">Restart dev server and try generating content again.</p>
           </div>

           <div className="text-center p-6 md:p-8 lg:p-10 xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
             <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4">
               <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">✨</span>
             </div>
             <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3">Enjoy</h3>
             <p className="text-gray-400 text-sm md:text-base lg:text-lg">Create amazing AI-powered blog content effortlessly.</p>
           </div>
         </div>
       </section>

       <section className="text-center py-16 lg:py-20 xl:py-24">
         <div className="max-w-5xl mx-auto">
           <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6 lg:mb-8">Ready to Generate Real Content?</h2>
           <p className="text-gray-300 mb-8 lg:mb-12 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed">
             Add your Gemini API key to start creating professional, AI-generated blog content with our enhanced boilerplate system.
           </p>
           <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 justify-center items-center">
              <a href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 md:px-10 md:py-4 lg:px-12 lg:py-5 text-base md:text-lg lg:text-xl font-semibold rounded-xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 min-w-[160px] md:min-w-[180px] lg:min-w-[200px] inline-block text-center">
                Contact Us Today
              </a>
               <a href="${serviceRoute}" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 md:px-10 md:py-4 lg:px-12 lg:py-5 text-base md:text-lg lg:text-xl font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 min-w-[160px] md:min-w-[180px] lg:min-w-[200px] inline-block text-center">
                 Learn More
               </a>
           </div>
         </div>
       </section>
    </div>
  </div>
</article>`;
      
        return NextResponse.json({ jsx: demoJSX, title: topic, description: `AI-generated blog post about ${topic}` });
    }



    let imageInfo = '';
    if (image) {
      imageInfo = `
MANDATORY HERO IMAGE REQUIREMENT:
- Image URL: ${image}

CRITICAL: You MUST include this exact hero image section at the very beginning of your JSX output, immediately after the opening <article> tag:

<div className="relative">
  <img src="${image}" alt="Blog header" className="w-full h-64 md:h-96 xl:h-[600px] 2xl:h-[800px] object-cover" />
  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
</div>

This is NOT optional. If an image URL is provided, you MUST include this exact code. The hero image goes at the top of the blog post, before the header section.
`;
    }

    const currentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const prompt = `Generate a complete, SEO-optimized JSX blog component about: ${topic}

${seoConfig.focusKeyword ? `TARGET KEYWORD: "${seoConfig.focusKeyword}"` : ''}
${seoConfig.secondaryKeywords?.length ? `SECONDARY KEYWORDS: ${seoConfig.secondaryKeywords.join(', ')}` : ''}
${seoConfig.searchIntent ? `SEARCH INTENT: ${seoConfig.searchIntent}` : ''}
${seoConfig.category ? `CATEGORY: ${seoConfig.category}` : ''}

${imageInfo}

IMPORTANT: Today's date is ${currentDate}. Use this date for the [TODAYS_DATE] placeholder.

SERVICE ROUTE INFORMATION:
- The "Learn More" button should link to: ${serviceRoute}
- This route corresponds to the service category related to the blog topic.
- Include 2-3 additional internal links to related services throughout the content.

 AVAILABLE SERVICE PAGES FOR INTERNAL LINKING:
- /services/marketing - Digital Marketing Services (GrowthEngine™ - $220M+ ad spend, 4.7x ROAS)
- /services/staffing - Global Staffing Solutions (TeamBolt™ - 3,201 employees, 98% satisfaction, 70-85% cost savings)
- /services/software-development - Software Development Services (BuildForge™ - 1,500+ apps built, 25+ developers)
- /services/seo - SEO Services (SEO Checkmate™ - 732 websites optimized, 300+ Page #1 rankings, 450% traffic increase)
- /services/transformation - Business Transformation (OPS Architect™ - 147+ businesses transformed, 1,000+ hours saved monthly)
- /services/ecommerce - E-commerce Solutions (EcomAscend™ - 120 brands scaled, $4.5K→$180K growth in 5 months)
- /contact - Contact Page
- /portfolio - Portfolio/Case Studies

SERVICE-SPECIFIC METRICS TO INCLUDE:
- Digital Marketing: $220M+ ad spend, 4.7x average ROAS, 500+ campaigns
- Global Staffing: 3,201 employees deployed, 98% satisfaction, 70-85% cost savings
- Software Development: 1,500+ applications built, 25+ expert developers, iOS/Android/web expertise
- SEO: 732 websites optimized, 300+ Page #1 rankings, 450% average traffic increase
- Transformation: 147+ businesses transformed, 1,000+ hours saved monthly, 30-50% cost reduction
- E-commerce: 120 brands scaled, average 4.5K→$180K revenue growth in 5 months

SERVICE FRAMEWORKS:
- GrowthEngine™ (Digital Marketing)
- TeamBolt™ (Global Staffing)
- BuildForge™ (Software Development)
- SEO Checkmate™ (SEO Services)
- OPS Architect™ (Business Transformation)
- EcomAscend™ (E-commerce Solutions)

TARGET KEYWORDS BY SERVICE:
- Digital Marketing: digital marketing services, google ads management, meta ads, social media marketing, conversion optimization, marketing ROI
- Global Staffing: global staffing solutions, remote teams, offshore development, virtual assistant services, b2b staffing, talent acquisition
- Web Development: web development services, custom website development, e-commerce development, react development, next.js development, shopify development
- SEO: SEO services, SEO optimization company, search engine optimization, technical SEO, content SEO, link building, local SEO
- Transformation: business process automation, workflow optimization, SAP integration, digital transformation, business transformation, operational excellence
- E-commerce: e-commerce solutions, shopify development, amazon marketing, conversion rate optimization, online store optimization

${createSystemPrompt(currentDate, serviceRoute, seoConfig, image)}`;

    const requestBody = {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 16384,
      },
    };

    console.log("Making Gemini API request...");
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error status:", response.status);
      console.error("Gemini API error response:", errorText);
      return NextResponse.json(
        { error: `Gemini API error: ${response.status} - ${errorText}` },
        { status: 500 }
      );
    }

    const data = await response.json();
    console.log("Gemini response:", JSON.stringify(data, null, 2));
    
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      console.error("No generated text found in response:", data);
      return NextResponse.json(
        { error: "No content generated from Gemini - check response structure" },
        { status: 500 }
      );
    }

    console.log("Raw generated text:", generatedText.substring(0, 500) + "...");

    // Parse the response to extract title, description, SEO data, FAQ data, and JSX
    let title = topic; // fallback
    let description = `AI-generated blog post about ${topic}`; // fallback
    let extractedFocusKeyword = seoConfig.focusKeyword || '';
    let extractedKeywords = seoConfig.secondaryKeywords?.join(', ') || '';
    let extractedCategory = seoConfig.category || '';
    let extractedFaqs: Array<{question: string, answer: string}> = [];
    let jsxContent = generatedText;

    try {
      // Work with jsxContent for all parsing to allow modifications
      jsxContent = generatedText;

      // Look for the FAQ_DATA: prefix followed by JSON
      const faqDataMatch = jsxContent.match(/FAQ_DATA:\s*(\{[\s\S]*?\})/m);
      if (faqDataMatch) {
        const jsonStr = faqDataMatch[1];
        const faqData = JSON.parse(jsonStr);
        extractedFaqs = faqData.questions || [];
        // Remove the FAQ_DATA part from the content
        jsxContent = jsxContent.replace(faqDataMatch[0], '').trim();
      }

      // Look for the SEO_DATA: prefix followed by JSON (new format)
      const seoDataMatch = jsxContent.match(/SEO_DATA:\s*(\{[\s\S]*?\})/m);
      if (seoDataMatch) {
        const jsonStr = seoDataMatch[1];
        const metadata = JSON.parse(jsonStr);
        title = metadata.title || title;
        description = metadata.description || description;
        extractedFocusKeyword = metadata.focusKeyword || extractedFocusKeyword;
        extractedKeywords = metadata.keywords || extractedKeywords;
        extractedCategory = metadata.category || extractedCategory;
        // Remove the SEO_DATA part from the JSX content
        jsxContent = jsxContent.replace(seoDataMatch[0], '').trim();
      } else {
        // Fallback: Look for SEO_TITLE: format (old format)
        const seoTitleMatch = generatedText.match(/^SEO_TITLE:\s*(\{[\s\S]*?\})/m);
        if (seoTitleMatch) {
          const jsonStr = seoTitleMatch[1];
          const metadata = JSON.parse(jsonStr);
          title = metadata.title || title;
          description = metadata.description || description;
          jsxContent = generatedText.replace(seoTitleMatch[0], '').trim();
        } else {
          // Fallback: Try to extract JSON from the beginning of the response
          const jsonMatch = generatedText.match(/^\s*(\{[\s\S]*?\})/);
          if (jsonMatch) {
            const jsonStr = jsonMatch[1];
            const metadata = JSON.parse(jsonStr);
            title = metadata.title || title;
            description = metadata.description || description;
            extractedFocusKeyword = metadata.focusKeyword || extractedFocusKeyword;
            extractedKeywords = metadata.keywords || extractedKeywords;
            extractedCategory = metadata.category || extractedCategory;
            jsxContent = generatedText.replace(jsonMatch[0], '').trim();
          } else {
            // Try alternative parsing - look for JSON anywhere in the first few lines
            const lines = generatedText.split('\n');
            for (let i = 0; i < Math.min(10, lines.length); i++) {
              const line = lines[i].trim();
              if (line.startsWith('{') && line.includes('"title"')) {
                try {
                  const metadata = JSON.parse(line);
                  title = metadata.title || title;
                  description = metadata.description || description;
                  extractedFocusKeyword = metadata.focusKeyword || extractedFocusKeyword;
                  extractedKeywords = metadata.keywords || extractedKeywords;
                  extractedCategory = metadata.category || extractedCategory;
                  jsxContent = lines.slice(i + 1).join('\n').trim();
                  break;
                } catch {
                  // Continue to next line
                }
              }
            }
          }
        }
      }
    } catch (error) {
      console.warn("Failed to parse metadata JSON, using fallbacks:", error);
      // Try to extract title from JSX h1 tag as fallback
      const titleMatch = jsxContent.match(/<h1[^>]*>([^<]+)<\/h1>/);
      if (titleMatch) {
        title = titleMatch[1].trim();
      }
    }

    console.log("Final extracted title:", title);
    console.log("Final extracted description:", description);

    // Clean up the JSX response
    let cleanedJSX = jsxContent
      .replace(/```jsx\n?/g, "")
      .replace(/```\n?/g, "")
      .replace(/```javascript\n?/g, "")
      .replace(/^SEO_TITLE:\s*\{[\s\S]*?\}/gm, "") // Remove any remaining SEO_TITLE JSON from beginning
      .replace(/^\s*\{[\s\S]*?\}\s*$/gm, "") // Remove any remaining JSON lines
      .trim();

    // Additional robust cleaning to ensure no metadata artifacts remain
    // Find the actual start of JSX content (first HTML tag)
    const jsxStartMatch = cleanedJSX.match(/<(article|div|section)/i);
    if (jsxStartMatch) {
      const jsxStartIndex = cleanedJSX.indexOf(jsxStartMatch[0]);
      cleanedJSX = cleanedJSX.substring(jsxStartIndex).trim();
    }

    // Remove any remaining non-HTML content before the first tag
    cleanedJSX = cleanedJSX.replace(/^[^<]*/, '').trim();

    // Validate that the blog content is complete (has proper closing tags)
    const hasOpeningArticle = cleanedJSX.includes('<article');
    const hasClosingArticle = cleanedJSX.includes('</article>');
    const hasCompleteStructure = hasOpeningArticle && hasClosingArticle;

    if (!hasCompleteStructure) {
      console.warn('Generated blog appears incomplete - missing closing tags');
      return NextResponse.json({
        error: 'Blog generation was truncated by AI. The response was incomplete.',
        jsx: cleanedJSX,
        title: topic,
        description: `AI-generated blog post about ${topic}`,
        seo: {
          focusKeyword: extractedFocusKeyword,
          keywords: extractedKeywords,
          category: extractedCategory,
        },
        faqs: extractedFaqs,
        isIncomplete: true,
      }, { status: 206 }); // Use 206 (Partial Content) status
    }

    // If the response contains a full component function, extract just the JSX part
    if (cleanedJSX.includes('return (') && cleanedJSX.includes(')')) {
      const returnMatch = cleanedJSX.match(/return\s*\(([\s\S]*)\)/);
      if (returnMatch) {
        cleanedJSX = returnMatch[1].trim();
      }
    }

    // Remove any leading/trailing parentheses if they exist
    if (cleanedJSX.startsWith('(') && cleanedJSX.endsWith(')')) {
      cleanedJSX = cleanedJSX.slice(1, -1).trim();
    }

    return NextResponse.json({
      jsx: cleanedJSX,
      title,
      description,
      faqs: extractedFaqs,
      seo: {
        focusKeyword: extractedFocusKeyword,
        keywords: extractedKeywords,
        category: extractedCategory,
      }
    });
  } catch (error) {
    console.error("Error in generate-blog API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}