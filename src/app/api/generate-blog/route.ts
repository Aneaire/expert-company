import { NextRequest, NextResponse } from "next/server";
import { auth, clerkClient } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { authors } from '@/lib/db/schema';
import { readdir } from 'fs/promises';
import { join } from 'path';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const IMAGES_DIR = join(process.cwd(), 'public', 'images');
const BLOG_DIR = join(IMAGES_DIR, 'blog');
 
const createSystemPrompt = (currentDate: string, image?: string) => `You are an expert React/Next.js developer and SEO specialist. Generate a complete blog post with optimized title and description, then create JSX blog components using this boilerplate structure and styling.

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
        <time className="text-sm md:text-base">[CURRENT_DATE]</time>
        <span className="hidden sm:inline">•</span>
        <span className="text-sm md:text-base">[READING_TIME] min read</span>
        \${author ? \`<span className="hidden sm:inline">•</span><span className="text-sm md:text-base">By \${author.name}</span>\` : ''}
      </div>
    </header>

    <div className="space-y-12">
      <section className="bg-white/5 backdrop-blur-sm p-6 md:p-8 lg:p-10 rounded-2xl border border-white/10">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6">Introduction</h2>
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

      <section className="space-y-8">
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

      <section className="space-y-8">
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

      <section className="text-center py-16 lg:py-20 xl:py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6 lg:mb-8">Ready to Get Started?</h2>
          <p className="text-gray-300 mb-8 lg:mb-12 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed">Transform your business with expert solutions tailored to your unique needs.</p>
          <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 justify-center items-center">
            <button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 py-3 md:px-10 md:py-4 lg:px-12 lg:py-5 text-base md:text-lg lg:text-xl font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 min-w-[160px] md:min-w-[180px] lg:min-w-[200px]">Contact Us Today</button>
            <button className="border border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm px-8 py-3 md:px-10 md:py-4 lg:px-12 lg:py-5 text-base md:text-lg lg:text-xl font-semibold rounded-xl transition-all duration-300 bg-transparent min-w-[160px] md:min-w-[180px] lg:min-w-[200px]">Learn More</button>
          </div>
        </div>
      </section>
    </div>
  </div>
</article>

OUTPUT FORMAT:
1. First, create SEO-optimized metadata:
SEO_TITLE: {"title": "Write an engaging, click-worthy title here (50-70 characters)", "description": "Write a compelling meta description that encourages clicks (150-160 characters)"}

2. Then, generate the complete JSX blog component using the boilerplate structure above. Use the EXACT title from step 1 in the [BLOG_TITLE] placeholder.

3. MANDATORY: If an image URL was provided, you MUST include the hero image section at the very top of the article, immediately after <article className="min-h-screen bg-black relative overflow-hidden isolate">

 CONTENT GENERATION RULES:
1. SEO OPTIMIZATION: Create compelling, keyword-rich titles (50-70 characters) and detailed meta descriptions (150-160 characters)
2. CONTENT AMOUNT & DEPTH: Generate substantial content (1500-3000 words) with detailed explanations
3. REPLACE ALL PLACEHOLDERS with topic-specific content
4. CONTENT ADAPTATION: Customize content based on topic while maintaining structure
5. JSX FORMAT FLEXIBILITY: Can modify structure for better content flow
6. STYLING REQUIREMENTS: Never change CSS classes, maintain responsive breakpoints
7. IMAGE HANDLING: MANDATORY - If image URL is provided, you MUST include the hero image section at the very top of the blog post using the exact JSX structure provided
8. AUTHOR HANDLING: Include in header metadata if provided
9. TEXT FORMATTING: NEVER use markdown syntax (**bold**, *italic*, etc.) or any other markup. Use proper JSX/HTML tags for formatting: <strong> for bold, <em> for italic, <code> for code, etc.
10. DATE HANDLING: For [CURRENT_DATE], determine today's date and format it as "Month Day, Year" (e.g., "November 28, 2025"). Use the current date when this prompt is executed.

Generate ONLY JSX markup without function wrappers, imports, or markdown formatting. Replace ALL placeholders with relevant, engaging content based on the given topic.

FINAL REMINDERS:
- For [CURRENT_DATE], use today's date: ${currentDate}
- If an image URL was provided in the IMAGE INFORMATION section above, you MUST include the hero image section at the very top of your JSX output.`;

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
    let { topic, author, image } = await request.json();

    // Randomly fill missing fields
    if (!topic) {
      const topics = [
        // Digital Marketing
        'Maximizing ROAS with Advanced Digital Marketing Strategies',
        'Multi-Platform Campaign Optimization for Better Conversions',
        'Proven Growth Hacking Techniques for Startups',
        'Data-Driven Advertising: From $0 to $1M Ad Spend',
        'Conversion Rate Optimization: Turning Clicks into Customers',
        'Social Media Marketing Automation and Scaling',
        'Influencer Marketing ROI: Measuring and Maximizing Impact',
        'Email Marketing Sequences That Drive 300% More Sales',
        'PPC Campaign Management: Google Ads Mastery',
        'Content Marketing Strategies for B2B Growth',

        // Global Staffing
        'Building High-Performance Remote Teams Across Borders',
        'Cost-Effective Global Staffing Solutions for Businesses',
        'Talent Acquisition in Emerging Markets: Best Practices',
        'Managing Distributed Teams: Communication and Culture',
        'Offshore Development Teams: Quality vs Cost Analysis',
        'Staffing for Scale: From 10 to 1000 Employees',
        'Workforce Optimization: Skills Matching and Productivity',
        'International HR Compliance and Legal Considerations',
        'Remote Work Culture: Building Trust and Accountability',
        'Global Talent Pool: Accessing Top Skills Worldwide',

        // Web Development
        'Modern Web Development: React, Next.js, and Performance',
        'E-commerce Platform Migration: Success Stories',
        'Custom Web Applications: From Concept to Launch',
        'Progressive Web Apps: The Future of Mobile Web',
        'Headless CMS Implementation for Content Teams',
        'API-First Development: Building Scalable Architectures',
        'Web Performance Optimization: Core Web Vitals Mastery',
        'Serverless Architecture: Benefits and Implementation',
        'Microservices vs Monoliths: Choosing the Right Approach',
        'DevOps for Web Development: CI/CD Pipelines',

        // SEO Services
        'Technical SEO: Crawling, Indexing, and Site Speed',
        'Content SEO: Creating Search-Engine Optimized Articles',
        'Local SEO Strategies for Brick-and-Mortar Businesses',
        'E-commerce SEO: Product Pages and Category Optimization',
        'Voice Search Optimization: Preparing for the Future',
        'Mobile SEO: Responsive Design and Page Speed',
        'Link Building Strategies: White Hat Techniques Only',
        'SEO Analytics: Tracking Rankings and Traffic Growth',
        'Schema Markup Implementation for Rich Snippets',
        'International SEO: Multi-Language Site Optimization',

        // Business Transformation
        'Digital Transformation: Legacy Systems to Modern Platforms',
        'Process Automation: Reducing Manual Work by 80%',
        'SAP Integration: Streamlining Enterprise Operations',
        'Workflow Optimization: Lean Principles in Practice',
        'Business Intelligence: Data-Driven Decision Making',
        'Change Management: Leading Teams Through Transformation',
        'Operational Excellence: Kaizen and Continuous Improvement',
        'Supply Chain Optimization: End-to-End Efficiency',
        'Financial Process Automation: Accounts Payable Digitization',
        'Customer Experience Transformation: Journey Mapping',

        // E-commerce Solutions
        'E-commerce Growth: From $5K to $500K Monthly Revenue',
        'Shopify Store Optimization: Conversion Rate Hacking',
        'Amazon FBA Success: Product Launch and Scaling',
        'Dropshipping Automation: Systems That Scale',
        'E-commerce Marketing: Customer Acquisition Channels',
        'Product Photography and Listing Optimization',
        'Inventory Management Systems for Online Stores',
        'Payment Processing Optimization: Reducing Cart Abandonment',
        'Customer Retention Strategies for E-commerce',
        'Marketplace Selling: eBay, Walmart, and Beyond'
      ];
      topic = topics[Math.floor(Math.random() * topics.length)];
    }

    if (!author) {
      const allAuthors = await db.select().from(authors);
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
             <button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 py-3 md:px-10 md:py-4 lg:px-12 lg:py-5 text-base md:text-lg lg:text-xl font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 min-w-[160px] md:min-w-[180px] lg:min-w-[200px]">
               Get API Key
             </button>
             <button className="border border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm px-8 py-3 md:px-10 md:py-4 lg:px-12 lg:py-5 text-base md:text-lg lg:text-xl font-semibold rounded-xl transition-all duration-300 bg-transparent min-w-[160px] md:min-w-[180px] lg:min-w-[200px]">
               Learn More
             </button>
           </div>
         </div>
       </section>
    </div>
  </div>
</article>`;
      
       return NextResponse.json({ jsx: demoJSX, title: topic, description: `AI-generated blog post about ${topic}` });
    }

    let authorInfo = '';
    if (author && author.name) {
      authorInfo = `
AUTHOR INFORMATION:
- Name: ${author.name}

Include a natural author bio section that mentions ${author.name}. Make the author section feel authentic and integrated with the content.
`;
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
    const prompt = `Generate a complete JSX blog component about: ${topic}\n\n${authorInfo}\n${imageInfo}\n\nIMPORTANT: Today's date is ${currentDate}. Use this date for the [CURRENT_DATE] placeholder.\n\n${createSystemPrompt(currentDate, image)}`;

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
        maxOutputTokens: 8192,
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

    // Parse the response to extract title, description, and JSX
    let title = topic; // fallback
    let description = `AI-generated blog post about ${topic}`; // fallback
    let jsxContent = generatedText;

    try {
      // Look for the SEO_TITLE: prefix followed by JSON at the beginning
      const seoTitleMatch = generatedText.match(/^SEO_TITLE:\s*(\{[\s\S]*?\})/m);
      if (seoTitleMatch) {
        const jsonStr = seoTitleMatch[1];
        const metadata = JSON.parse(jsonStr);
        title = metadata.title || title;
        description = metadata.description || description;
        // Remove the SEO_TITLE part from the JSX content
        jsxContent = generatedText.replace(seoTitleMatch[0], '').trim();
      } else {
        // Fallback: Try to extract JSON from the beginning of the response
        const jsonMatch = generatedText.match(/^\s*(\{[\s\S]*?\})/);
        if (jsonMatch) {
          const jsonStr = jsonMatch[1];
          const metadata = JSON.parse(jsonStr);
          title = metadata.title || title;
          description = metadata.description || description;
          // Remove the JSON part from the JSX content
          jsxContent = generatedText.replace(jsonMatch[0], '').trim();
        } else {
          // Try alternative parsing - look for JSON anywhere in the first few lines
          const lines = generatedText.split('\n');
          for (let i = 0; i < Math.min(5, lines.length); i++) {
            const line = lines[i].trim();
            if (line.startsWith('{') && line.includes('"title"') && line.includes('"description"')) {
              try {
                const metadata = JSON.parse(line);
                title = metadata.title || title;
                description = metadata.description || description;
                // Remove this line from jsxContent
                jsxContent = lines.slice(i + 1).join('\n').trim();
                break;
              } catch {
                // Continue to next line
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

    return NextResponse.json({ jsx: cleanedJSX, title, description });
  } catch (error) {
    console.error("Error in generate-blog API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}