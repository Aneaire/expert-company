import { NextResponse } from 'next/server';

// Services offered by Expert Solution Outsourcing
const SERVICES = [
  {
    name: 'Digital Marketing',
    framework: 'GrowthEngine™',
    description: 'Multi-platform campaigns (Google, Meta, TikTok), conversion optimization, advanced analytics',
    route: '/services/marketing',
    metrics: '$220M+ ad spend, 4.7x ROAS, 500+ campaigns',
    keywords: 'digital marketing services, google ads management, meta ads, social media marketing, conversion optimization'
  },
  {
    name: 'Global Staffing',
    framework: 'TeamBolt™',
    description: 'Remote teams, 24/7 support, talent matching, 70-85% cost savings',
    route: '/services/staffing',
    metrics: '3,201 employees deployed, 98% satisfaction, 70-85% cost savings',
    keywords: 'global staffing solutions, remote teams, offshore development, virtual assistant services, b2b staffing'
  },
  {
    name: 'Software Development',
    framework: 'BuildForge™',
    description: 'Web applications, mobile apps (iOS & Android), cross-platform solutions, API integration',
    route: '/services/software-development',
    metrics: '1,500+ applications built, 25+ expert developers, 99% satisfaction',
    keywords: 'software development services, mobile app development, iOS development, Android development, React Native, Flutter, web application development'
  },
  {
    name: 'SEO Services',
    framework: 'SEO Checkmate™',
    description: 'Technical SEO, content strategy, link building, local SEO',
    route: '/services/seo',
    metrics: '732 websites optimized, 300+ Page #1 rankings, 450% traffic increase',
    keywords: 'SEO services, SEO optimization company, search engine optimization, technical SEO, content SEO, link building'
  },
  {
    name: 'Business Transformation',
    framework: 'OPS Architect™',
    description: 'Process automation, workflow design, system integration, SAP integration',
    route: '/services/transformation',
    metrics: '147+ businesses transformed, 1,000+ hours saved monthly, 30-50% cost reduction',
    keywords: 'business process automation, workflow optimization, SAP integration, digital transformation, operational excellence'
  },
  {
    name: 'E-commerce Solutions',
    framework: 'EcomAscend™',
    description: 'Platform setup (Shopify, Amazon), CRO, inventory management',
    route: '/services/ecommerce',
    metrics: '120 brands scaled, $4.5K→$180K growth in 5 months',
    keywords: 'e-commerce solutions, shopify development, amazon marketing, conversion rate optimization, online store optimization'
  },
];

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export async function POST() {
  try {
    const selectedService = SERVICES[Math.floor(Math.random() * SERVICES.length)];

    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
      return NextResponse.json({
        service: selectedService.name,
        framework: selectedService.framework,
        topic: `${selectedService.name} Strategies for ${new Date().getFullYear()}`,
        focusKeyword: `${selectedService.name.toLowerCase()} strategies`,
        secondaryKeywords: `${selectedService.name} tips, ${selectedService.name} trends, ${selectedService.name} best practices`,
        searchIntent: 'informational',
        category: selectedService.name,
        demoMode: true,
      });
    }

    const prompt = `You are an expert content strategist for Expert Solution Outsourcing B2B services company.

SELECTED SERVICE: ${selectedService.name} (${selectedService.framework})
SERVICE DESCRIPTION: ${selectedService.description}
SERVICE ROUTE: ${selectedService.route}
KEY METRICS: ${selectedService.metrics}
TARGET KEYWORDS: ${selectedService.keywords}

Generate ONE SEO-optimized blog topic for ${new Date().getFullYear()}.

Return ONLY valid JSON:
{
  "topic": "Compelling B2B blog title that would attract decision makers (include service name or framework)",
  "focusKeyword": "2-4 word lowercase primary keyword from target keywords",
  "secondaryKeywords": "3-5 comma-separated LSI variations",
  "searchIntent": "informational OR commercial OR transactional",
  "category": "${selectedService.name}"
}

Requirements:
- Topic should be timely, actionable for ${new Date().getFullYear()}
- Focus keyword must have good search volume and low-medium competition
- Include service metrics (${selectedService.metrics}) when relevant
- Match B2B decision-making search intent
- No special characters in topic
- Consider ${selectedService.framework} framework in topic

No markdown, no backticks, just JSON.`;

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
        maxOutputTokens: 2048,
      },
    };

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', errorText);
      return NextResponse.json({ error: `Gemini API error: ${response.status}` }, { status: 500 });
    }

    const data = await response.json();
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      return NextResponse.json({ error: 'No content generated' }, { status: 500 });
    }

    console.log('Raw AI response:', generatedText.substring(0, 500));

    let aiResponse;
    try {
      let cleanedText = generatedText.replace(/```json\n?|\n?```/g, '').trim();

      // Try to extract JSON if there's extra text around it
      const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        cleanedText = jsonMatch[0];
      }

      aiResponse = JSON.parse(cleanedText);
    } catch (error) {
      console.error('Failed to parse AI response:', generatedText);
      console.error('Parse error:', error);
      return NextResponse.json({ error: 'Failed to parse AI response', rawResponse: generatedText.substring(0, 200) }, { status: 500 });
    }

    return NextResponse.json({
      service: selectedService.name,
      framework: selectedService.framework,
      route: selectedService.route,
      ...aiResponse,
    });
  } catch (error) {
    console.error('Error generating blog topic:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate topic' },
      { status: 500 }
    );
  }
}
