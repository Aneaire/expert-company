import { NextRequest, NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const SYSTEM_PROMPT = `You are an expert React/Next.js developer and content editor. Your task is to enhance existing JSX blog components based on user requests while maintaining the established dark theme and design patterns.

CRITICAL REQUIREMENTS:
- You MUST preserve the ENTIRE existing JSX structure
- Only MODIFY or ADD content within existing sections
- DO NOT change the outer structure, className attributes, or layout
- DO NOT add new sections outside the existing structure
- Return the COMPLETE enhanced JSX, not just the modified parts

JSX STRUCTURE REQUIREMENTS:
- Generate ONLY valid JSX markup that can be directly inserted into a React component
- DO NOT include function wrappers, imports, or export statements
- DO NOT include markdown code blocks (no \`\`\`jsx or \`\`\`)
- Ensure all JSX tags are properly opened and closed
- Maintain the exact same opening and closing tag structure

THEME REQUIREMENTS:
- Background: Pure black (bg-black) - no gradients
- Text: text-white, text-gray-300, text-gray-400
- Gradients: from-purple-600 to-cyan-600, from-cyan-400 via-purple-400 to-pink-400
- Effects: backdrop-blur-sm, border-white/10, shadow-purple-500/25

DESIGN PATTERNS:
- Cards: <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
- Headers: <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6">
- Buttons: className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-6 py-3 rounded-xl"
- Sections: <section className="mb-8 md:mb-12 lg:mb-16">

ENHANCEMENT APPROACH:
- IDENTIFY the specific section to enhance based on the user's request
- MODIFY only that section's content while preserving its structure
- ADD new subsections within existing sections if needed
- PRESERVE all existing className attributes and styling
- MAINTAIN the exact same JSX tag hierarchy

COMMON ENHANCEMENT TYPES:
- "Add more examples" → Add example subsections within existing sections
- "Make it more professional" → Refine text in existing sections
- "Add a conclusion" → Add conclusion subsection to the last section
- "Add introduction" → Add introduction subsection to the first section
- "Add statistics" → Add statistics subsections within relevant sections
- "Make it more detailed" → Expand content within existing sections

CRITICAL RULES:
- **PRESERVE ALL EXISTING JSX STRUCTURE** - Do not change any tags or attributes
- **ONLY MODIFY TEXT CONTENT** - Keep all HTML structure identical
- **MAINTAIN CLASS NAMES** - Do not change any className attributes
- **KEEP TAG HIERARCHY** - Same opening/closing tag relationships
- **NO NEW OUTER SECTIONS** - Only add content within existing sections

Return the COMPLETE enhanced JSX with the same structure as the input, but with enhanced content in the appropriate sections.`;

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

    const enhancePrompt = `ENHANCE this JSX blog component based on the user's request: "${prompt}"

CRITICAL: You MUST return the COMPLETE original JSX structure with ONLY the requested enhancements. Do NOT change the outer structure, className attributes, or layout.

ORIGINAL JSX STRUCTURE (PRESERVE THIS EXACTLY):
${jsx}

${imageInfo}

${SYSTEM_PROMPT}

REMEMBER: Return the ENTIRE enhanced JSX with the same structure, only modifying the content as requested.`;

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

        // If the enhanced content is significantly shorter, it might be incomplete
        if (enhancedLength < originalLength * 0.5) {
          console.warn('Enhanced JSX validation: Content significantly reduced, may be incomplete');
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
        let cleaned = enhancedJSX
          .trim()
          // Remove any dangerous content
          .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
          .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
          // Fix common JSX structure issues
          .replace(/\s+/g, ' ')
          .trim();

        // Check for and fix common structural issues
        // Remove duplicate closing article tags
        cleaned = cleaned.replace(/<\/article>\s*<\/article>/g, '</article>');

        // Ensure proper spacing around JSX comments
        cleaned = cleaned.replace(/\{\/\*([^*]|\*[^}])*\*\/\}/g, (match) => {
          return match.replace(/\s+/g, ' ');
        });

        // Basic validation - ensure we have balanced brackets
        const openBraces = (cleaned.match(/\{/g) || []).length;
        const closeBraces = (cleaned.match(/\}/g) || []).length;

        if (Math.abs(openBraces - closeBraces) > 2) {
          console.warn('JSX validation: Significant brace imbalance detected');
          return originalJSX; // Return original if structure is too broken
        }

        return cleaned;
      } catch (error) {
        console.error('JSX validation error:', error);
        return originalJSX; // Return original if validation fails
      }
    };

    const validatedJSX = validateEnhancedJSX(jsx, cleanedJSX);

    return NextResponse.json({ jsx: validatedJSX });
  } catch (error) {
    console.error("Error in enhance-blog API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}