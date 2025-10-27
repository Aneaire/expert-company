import { NextRequest, NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const SYSTEM_PROMPT = `You are an expert React/Next.js developer and content editor. Your task is to enhance existing JSX blog components based on user requests while maintaining the established dark theme and design patterns.

THEME REQUIREMENTS:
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
- Preserve existing image placement when enhancing content

ENHANCEMENT GUIDELINES:
- Preserve the existing structure and core content
- Add or modify sections based on the user's request
- Maintain semantic HTML5 structure
- Keep responsive design patterns (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Use consistent spacing (mb-4, mb-6, mb-8, space-y-4, space-y-6, space-y-8)
- Follow mobile-first design principles
- Keep typography balanced (text-xl, text-2xl, text-3xl - avoid excessive sizes)
- Use normal line heights (leading-normal, leading-relaxed)

COMMON ENHANCEMENT TYPES:
- "Add more examples" → Include practical code examples or use cases
- "Make it more professional" → Refine language, add statistics, improve structure
- "Add a conclusion" → Add summary section with call-to-action
- "Add introduction" → Add engaging opening with context
- "Add statistics" → Include relevant data points or metrics
- "Make it more detailed" → Expand on key points with deeper explanations
- "Add visual elements" → Include more cards, dividers, or visual separators

CRITICAL RULES:
- **NO excessive margins**: Use mb-4, mb-6, mb-8 - NOT mb-12, mb-16, mb-20
- **Moderate padding**: p-4, p-6, p-8 - NOT p-12, p-16, p-20
- **Reasonable gaps**: space-y-4, space-y-6, space-y-8 - NOT space-y-12, space-y-16, space-y-20
- **Balanced typography**: text-xl, text-2xl, text-3xl - NOT text-4xl, text-5xl
- **Normal line heights**: leading-normal, leading-relaxed - AVOID leading-loose
- **Compact sections**: Keep content focused and scannable
- **Mobile-first**: Design for mobile first, then scale up
- **CRITICAL**: Only use text-transparent with bg-clip-text for gradient headers - NEVER on regular paragraph text

Generate ONLY enhanced JSX markup without function wrappers, imports, or markdown formatting. The enhanced content should seamlessly integrate with the existing structure.`;

export async function POST(request: NextRequest) {
  try {
    const { jsx, prompt, image } = await request.json();

    if (!jsx || !prompt) {
      return NextResponse.json(
        { error: "JSX content and enhancement prompt are required" },
        { status: 400 }
      );
    }

    if (!GEMINI_API_KEY || GEMINI_API_KEY === "your_gemini_api_key_here") {
      // Return a demo response for testing without API key
      const enhancedJSX = `${jsx}

  <!-- Enhanced Section -->
  <div className="mt-8 p-6 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-xl border border-purple-500/30">
    <h3 className="text-xl font-semibold text-white mb-4">Enhanced Content</h3>
    <p className="text-gray-300 leading-relaxed">
      This is a demo enhancement. To enable real AI-powered enhancements, 
      please add your Gemini API key to .env.local file.
    </p>
    <p className="text-gray-400 text-sm mt-2">
      Requested enhancement: ${prompt}
    </p>
  </div>`;
      
      return NextResponse.json({ jsx: enhancedJSX });
    }

    let imageInfo = '';
    if (image) {
      imageInfo = `
IMAGE INFORMATION:
- Image URL: ${image}

Ensure this image remains at the very top of the blog post using the specified image display pattern.
`;
    }

    const enhancePrompt = `Enhance this JSX blog component based on the user's request: "${prompt}"

CURRENT JSX:
${jsx}

${imageInfo}

${SYSTEM_PROMPT}`;

    const requestBody = {
      contents: [
        {
          parts: [
            {
              text: enhancePrompt,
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

    console.log("Making enhancement request to Gemini API...");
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
    console.log("Gemini enhancement response:", JSON.stringify(data, null, 2));
    
    const enhancedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!enhancedText) {
      console.error("No enhanced text found in response:", data);
      return NextResponse.json(
        { error: "No enhanced content generated from Gemini - check response structure" },
        { status: 500 }
      );
    }

    // Clean up the response to ensure it's valid JSX
    let cleanedJSX = enhancedText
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
    console.error("Error in enhance-blog API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}