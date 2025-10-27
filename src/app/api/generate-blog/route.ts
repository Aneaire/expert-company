import { NextRequest, NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const SYSTEM_PROMPT = `You are an expert React/Next.js developer. Generate JSX blog components that match this dark theme:

THEME:
- Background: bg-slate-900, bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900
- Text: text-white, text-gray-300, text-gray-400
- Gradients: from-purple-600 to-cyan-600, from-cyan-400 via-purple-400 to-pink-400
- Effects: backdrop-blur-sm, border-white/10, shadow-purple-500/25

DESIGN PATTERNS:
- Cards: <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-0.5 rounded-2xl"><div className="bg-slate-900 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
- Headers: <h1 className="bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
- Buttons: className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-6 py-3 rounded-xl"
- Ambient: <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse">

AUTHOR DISPLAY:
- Always show author information as: "Author: [Author Name]"
- Simple text format, no cards, no age details, no complex styling
- Just plain text: <p className="text-gray-300">Author: John Doe</p>

IMAGE DISPLAY:
- If an image URL is provided, ALWAYS display it at the very top of the blog
- Use this pattern: <img src="[IMAGE_URL]" alt="Blog header" className="w-full h-64 md:h-96 object-cover rounded-xl mb-8 border border-white/10" />
- Image should be the first element after the opening tag, before any headers
- Make image responsive with proper aspect ratio and styling

CONTENT STRUCTURE:
- Article with semantic HTML5 tags
- Clear heading hierarchy (h1 > h2 > h3)
- Introduction, main sections, code examples, conclusion
- Author info and call-to-action

CRITICAL DESIGN RULES:
- **NO excessive margins**: Use mb-4, mb-6, mb-8 - NOT mb-12, mb-16, mb-20
- **Moderate padding**: p-4, p-6, p-8 - NOT p-12, p-16, p-20
- **Reasonable gaps**: space-y-4, space-y-6, space-y-8 - NOT space-y-12, space-y-16, space-y-20
- **Balanced typography**: text-xl, text-2xl, text-3xl - NOT text-4xl, text-5xl
- **Normal line heights**: leading-normal, leading-relaxed - AVOID leading-loose
- **Compact sections**: Keep content focused and scannable
- **Avoid over-spacing**: Don't create excessive white space
- **Mobile-first**: Design for mobile first, then scale up

RESPONSIVE CARD SYSTEM:
- **Mobile**: grid-cols-1 (single column stacking)
- **Tablet**: grid-cols-2 (two columns)
- **Desktop**: grid-cols-3 (three columns maximum)
- **Card Grid Pattern**: 
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
- **NEVER use fixed 3-column on mobile** - always start with grid-cols-1
- **Progressive enhancement**: Add columns only on larger screens
- **Equal height cards**: Use h-full or flex to ensure consistent card heights
- **Proper gaps**: gap-6 mobile, gap-8 tablet, gap-10 desktop

MOBILE RESPONSIVENESS:
- Mobile-first design (320px+)
- Responsive typography: text-lg mobile → text-xl tablet → text-2xl desktop
- **Main Titles**: text-2xl mobile → text-3xl tablet → text-4xl desktop (not larger)
- **Section Headers**: text-xl mobile → text-2xl tablet → text-3xl desktop
- **Line Height**: leading-normal for titles, leading-relaxed for body text (avoid leading-loose)
- **CRITICAL**: Only use text-transparent with bg-clip-text for gradient headers - NEVER on regular paragraph text or card content
- Flexible layouts: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Touch-friendly buttons (min-h-12, px-6 py-3)
- Responsive images with object-cover
- Collapsible sections for mobile
- Sticky headers with proper z-index

BREAKPOINTS:
- Mobile: default (320px - 767px)
- Tablet: md: (768px - 1023px)  
- Desktop: lg: (1024px - 1279px)
- Large: xl: (1280px+)

ADVANCED SPACING & LAYOUT:
- **Generous Padding**: p-8 mobile → p-12 tablet → p-16 desktop for main sections
- **Section Gaps**: space-y-12 mobile → space-y-16 tablet → space-y-20 desktop
- **Card Spacing**: gap-6 mobile → gap-8 tablet → gap-10 desktop
- **Content Breathing Room**: max-w-4xl mx-auto with proper margins
- **Line Height**: leading-normal for headings, leading-relaxed for body text
- **Element Margins**: mb-8 mobile → mb-12 tablet → mb-16 desktop between sections
- **Grid Gaps**: gap-4 mobile → gap-6 tablet → gap-8 desktop
- **Button Spacing**: space-x-4 between buttons, gap-2 in button groups
- **List Spacing**: space-y-3 for list items, space-y-4 for nested lists
- **Form Spacing**: space-y-6 between form groups, gap-4 between labels and inputs

VISUAL HIERARCHY:
- **Clear Content Separation**: Use borders and background variations
- **Progressive Disclosure**: Expandable sections with smooth transitions
- **White Space**: Generous margins around important elements
- **Content Flow**: Logical reading progression with proper spacing
- **Focus States**: Clear visual feedback with spacing changes

Generate ONLY JSX markup without function wrappers, imports, or markdown formatting. Use responsive design with md:, lg:, and xl: breakpoints throughout.`;

export async function POST(request: NextRequest) {
  try {
    const { topic, author, image } = await request.json();

    if (!topic) {
      return NextResponse.json(
        { error: "Topic is required" },
        { status: 400 }
      );
    }

    if (!GEMINI_API_KEY || GEMINI_API_KEY === "your_gemini_api_key_here") {
      // Return a demo response for testing without API key
      const demoJSX = `<article className="bg-card text-card-foreground rounded-lg p-6 border space-y-6">
  <header className="space-y-4">
    <h1 className="text-3xl font-bold text-foreground">${topic}</h1>
    <div className="flex items-center gap-4 text-sm text-muted-foreground">
      <time>Today</time>
      <span>•</span>
      <span>AI Generated</span>
    </div>
  </header>
  
  <section className="space-y-4">
    <p className="text-lg leading-relaxed">
      This is a demo blog post about ${topic}. To generate real content with AI, 
      please add your Gemini API key to .env.local file.
    </p>
    
    <div className="bg-muted p-4 rounded-md">
      <h3 className="font-semibold mb-2">Getting Started</h3>
      <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
        <li>Add your Gemini API key to .env.local</li>
        <li>Restart the development server</li>
        <li>Try generating a blog again</li>
      </ol>
    </div>
  </section>
  
  <footer className="pt-6 border-t">
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        Generated with AI • Theme-matched design
      </p>
      <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90">
        Share Article
      </button>
    </div>
  </footer>
</article>`;
      
      return NextResponse.json({ jsx: demoJSX });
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
IMAGE INFORMATION:
- Image URL: ${image}

Include this image at the very top of the blog post using the specified image display pattern.
`;
    }

    const prompt = `Generate a complete JSX blog component about: ${topic}\n\n${authorInfo}\n${imageInfo}\n\n${SYSTEM_PROMPT}`;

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

    // Clean up the response to ensure it's valid JSX
    let cleanedJSX = generatedText
      .replace(/```jsx\n?/g, "")
      .replace(/```\n?/g, "")
      .replace(/```javascript\n?/g, "")
      .trim();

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

    return NextResponse.json({ jsx: cleanedJSX });
  } catch (error) {
    console.error("Error in generate-blog API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}