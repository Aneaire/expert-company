import { NextRequest, NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const SYSTEM_PROMPT = `You are an expert content editor specializing in enhancing blog posts. Your task is to improve the content of an existing blog post based on user requests while maintaining the exact same JSX structure and styling.

CONTENT ENHANCEMENT GUIDELINES:
- Focus on improving text content, examples, explanations, and readability
- Add relevant details, statistics, or examples when requested
- Improve clarity, professionalism, and engagement
- Maintain the same tone and style as the original content
- Keep all technical information accurate and up-to-date

STRUCTURAL REQUIREMENTS:
- PRESERVE the ENTIRE JSX structure exactly as provided
- DO NOT change any HTML tags, className attributes, or layout
- DO NOT add new sections or modify the existing structure
- Return the COMPLETE enhanced JSX with identical structure

CONTENT IMPROVEMENT TYPES:
- "Add more examples" → Add practical examples within existing content areas
- "Make it more detailed" → Expand explanations and add more comprehensive information
- "Add statistics/data" → Include relevant statistics, data points, or metrics
- "Improve clarity" → Rewrite confusing sections for better understanding
- "Add conclusion" → Enhance or add to the existing conclusion section
- "Make more professional" → Refine language and improve professional tone

OUTPUT FORMAT:
Return ONLY the complete JSX with enhanced content. Do not include any explanations, comments, or additional text outside the JSX structure.`;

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

    const enhancePrompt = `Please enhance this blog post based on the following user request: "${prompt}"

CRITICAL: You MUST return the COMPLETE, UNCHANGED JSX structure with the same opening and closing tags.

ORIGINAL BLOG CONTENT (PRESERVE THIS EXACT STRUCTURE):
${jsx}

${imageInfo}

${SYSTEM_PROMPT}

INSTRUCTIONS:
1. Read the user's enhancement request carefully
2. Identify which parts of the content need to be improved
3. Enhance ONLY the text content within the existing JSX structure
4. Return the ENTIRE JSX with the same structure, only modifying text content
5. DO NOT change any HTML tags, attributes, or layout
6. DO NOT remove or add any JSX structural elements

The response must start with <article and end with </article>, maintaining all original structure.`;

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

    // Validate that the enhanced JSX maintains similar structure to original
    const validateEnhancedJSX = (originalJSX: string, enhancedJSX: string): string => {
      try {
        // Basic structure validation
        const originalLength = originalJSX.length;
        const enhancedLength = enhancedJSX.length;

        // If the enhanced content is way too short, it might be incomplete
        if (enhancedLength < originalLength * 0.3) {
          console.warn('Enhanced JSX validation: Content too short, may be incomplete');
          return originalJSX; // Return original
        }

        // Check if basic structure is maintained
        const originalHasArticle = originalJSX.includes('<article');
        const enhancedHasArticle = enhancedJSX.includes('<article');

        if (originalHasArticle && !enhancedHasArticle) {
          console.warn('Enhanced JSX validation: Lost article structure');
          return originalJSX; // Return original
        }

        // Clean and validate JSX structure
        const cleaned = enhancedJSX
          .trim()
          // Remove any dangerous content
          .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
          .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
          // Clean up whitespace
          .replace(/\s+/g, ' ')
          .trim();

        // Basic validation - ensure we have reasonable JSX structure
        const openBraces = (cleaned.match(/\{/g) || []).length;
        const closeBraces = (cleaned.match(/\}/g) || []).length;

        if (Math.abs(openBraces - closeBraces) > 10) {
          console.warn('JSX validation: Major brace imbalance detected');
          return originalJSX; // Return original if structure is too broken
        }

        return cleaned;
      } catch (error) {
        console.error('JSX validation error:', error);
        return originalJSX; // Return original if validation fails
      }
    };

    const validatedJSX = validateEnhancedJSX(jsx, cleanedJSX);

    console.log("Enhancement result - Original length:", jsx.length, "Enhanced length:", validatedJSX.length, "Changed:", jsx !== validatedJSX);

    return NextResponse.json({ jsx: validatedJSX });
  } catch (error) {
    console.error("Error in enhance-blog API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}