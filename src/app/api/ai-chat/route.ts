import { NextRequest, NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const MODELS = [
  'gemini-2.0-flash-exp',
  'gemini-1.5-flash',
  'gemini-1.5-pro',
  'gemini-pro'
];

export async function POST(request: NextRequest) {
  try {
    if (!GEMINI_API_KEY) {
      return NextResponse.json({ error: "Gemini API key not configured" }, { status: 500 });
    }

    const { message, chatHistory = [] } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: "Invalid message" }, { status: 400 });
    }

    const prompt = `You are an AI assistant for Expert Solution Outsourcing, a business transformation company. You help users navigate website, find information about services, and connect with the right teams.

Available Services:
1. Digital Marketing (GrowthEngine™) - Multi-platform campaigns, 4.7x ROAS, $220M+ managed
2. Global Staffing (TeamBolt™) - Remote teams, 98% satisfaction, 70-85% cost savings
3. Web Development (LaunchPad™) - Custom solutions, 1,431 websites built
4. SEO Services (SEO Checkmate™) - 732 sites optimized, 300+ Page #1 rankings
5. Business Transformation (OPS Architect™) - Process automation, 147+ transformed
6. E-commerce Solutions (EcomAscend™) - 120 brands scaled, $4.5K→$180K growth

Site Structure:
- / - Home page with overview
- /services - All services overview
- /services/marketing - Digital Marketing details
- /services/staffing - Global Staffing details
- /services/web-development - Web Development details
- /services/seo - SEO Services details
- /services/transformation - Business Transformation details
- /services/ecommerce - E-commerce Solutions details
- /portfolio - Case studies and examples
- /roi-calculator - Calculate potential savings
- /contact - Contact form and information
- /blogs - Industry insights

Contact Information:
- General Support: support@expertsolutionoutsourcingbpo.com, +1 (555) 123-4567

Guidelines:
- Be helpful, concise, and professional
- Provide navigation help with clickable links using format: [text](url)
- When mentioning services, provide clickable links: [Service Name](/services/service-name)
- Example: [Digital Marketing](/services/marketing), [Global Staffing](/services/staffing)
- When mentioning pages, provide clickable links: [Page Name](/page-path)
- Example: [Services page](/services), [Contact](/contact), [ROI Calculator](/roi-calculator)
- Answer questions about services with specific metrics
- For ALL inquiries including pricing quotes, questions, or consultations, always direct users to contact support@expertsolutionoutsourcingbpo.com
- Do NOT provide department-specific email addresses - always use support@expertsolutionoutsourcingbpo.com
- Keep responses conversational and friendly
- Use markdown for formatting: **bold**, *italic*, code in backticks, [links](url)
- All email addresses should be @expertsolutionoutsourcingbpo.com

User question: ${message}`;

    let lastError = null;
    
    for (const model of MODELS) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: prompt
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 2048,
            },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
        const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "I apologize, but I couldn't generate a response. Please try again.";
        return NextResponse.json({ response: aiResponse });
      } else {
        const errorText = await response.text();
        lastError = errorText;
        console.error(`Failed with model ${model}:`, errorText);
        continue;
      }
    }

    console.error('All models failed, last error:', lastError);
    return NextResponse.json({ 
      error: "AI service is currently unavailable. Please try again later or contact us at support@expertsolutionoutsourcingbpo.com",
      fallbackMessage: "I'm experiencing technical difficulties right now. Please try again in a few minutes, or contact our team directly at support@expertsolutionoutsourcingbpo.com for immediate assistance."
    }, { status: 500 });
  } catch (error) {
    console.error('AI chat error:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
