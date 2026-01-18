/**
 * SEO Utilities for Blog Content Analysis and Validation
 */

// ============ KEYWORD ANALYSIS ============

export interface KeywordAnalysis {
  keyword: string;
  count: number;
  density: number;
  inTitle: boolean;
  inFirstParagraph: boolean;
  inHeadings: boolean;
  inConclusion: boolean;
  status: 'optimal' | 'low' | 'high' | 'missing';
}

export interface ContentQualityScore {
  overall: number;
  breakdown: {
    keywordUsage: number;
    contentLength: number;
    headingStructure: number;
    internalLinks: number;
    readability: number;
    faqPresence: number;
  };
  suggestions: string[];
}

export interface InternalLinkValidation {
  url: string;
  anchorText: string;
  isValid: boolean;
  isInternal: boolean;
}

/**
 * Calculate keyword density in content
 * Optimal range: 1-2% for focus keyword
 */
export function calculateKeywordDensity(content: string, keyword: string): number {
  if (!content || !keyword) return 0;
  
  // Strip HTML tags for accurate word count
  const plainText = content.replace(/<[^>]*>/g, ' ').toLowerCase();
  const words = plainText.split(/\s+/).filter(w => w.length > 0);
  const totalWords = words.length;
  
  if (totalWords === 0) return 0;
  
  // Count keyword occurrences (case-insensitive, whole word)
  const keywordLower = keyword.toLowerCase();
  const keywordRegex = new RegExp(`\\b${escapeRegex(keywordLower)}\\b`, 'gi');
  const matches = plainText.match(keywordRegex);
  const keywordCount = matches ? matches.length : 0;
  
  // Calculate density as percentage
  const density = (keywordCount / totalWords) * 100;
  return Math.round(density * 100) / 100; // Round to 2 decimal places
}

/**
 * Analyze keyword placement in content
 */
export function analyzeKeywordPlacement(
  content: string, 
  title: string, 
  keyword: string
): KeywordAnalysis {
  const plainText = content.replace(/<[^>]*>/g, ' ').toLowerCase();
  const keywordLower = keyword.toLowerCase();
  const keywordRegex = new RegExp(`\\b${escapeRegex(keywordLower)}\\b`, 'gi');
  
  // Count occurrences
  const matches = plainText.match(keywordRegex);
  const count = matches ? matches.length : 0;
  
  // Calculate density
  const words = plainText.split(/\s+/).filter(w => w.length > 0);
  const density = words.length > 0 ? (count / words.length) * 100 : 0;
  
  // Check in title
  const inTitle = title.toLowerCase().includes(keywordLower);
  
  // Check in first paragraph (first 150 words)
  const firstParagraph = words.slice(0, 150).join(' ');
  const inFirstParagraph = firstParagraph.includes(keywordLower);
  
  // Check in headings
  const headingMatches = content.match(/<h[1-6][^>]*>([^<]*)<\/h[1-6]>/gi);
  const headingsText = headingMatches ? headingMatches.join(' ').toLowerCase() : '';
  const inHeadings = headingsText.includes(keywordLower);
  
  // Check in conclusion (last 100 words)
  const conclusion = words.slice(-100).join(' ');
  const inConclusion = conclusion.includes(keywordLower);
  
  // Determine status
  let status: 'optimal' | 'low' | 'high' | 'missing';
  if (count === 0) {
    status = 'missing';
  } else if (density < 0.5) {
    status = 'low';
  } else if (density > 2.5) {
    status = 'high';
  } else {
    status = 'optimal';
  }
  
  return {
    keyword,
    count,
    density: Math.round(density * 100) / 100,
    inTitle,
    inFirstParagraph,
    inHeadings,
    inConclusion,
    status,
  };
}

// ============ CONTENT QUALITY SCORING ============

/**
 * Calculate overall content quality score (0-100)
 */
export function calculateContentQuality(
  content: string,
  title: string,
  focusKeyword?: string,
  description?: string
): ContentQualityScore {
  const plainText = content.replace(/<[^>]*>/g, ' ');
  const words = plainText.split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;
  
  const suggestions: string[] = [];
  
  // 1. Content Length Score (0-20)
  let contentLengthScore = 0;
  if (wordCount >= 2000) {
    contentLengthScore = 20;
  } else if (wordCount >= 1500) {
    contentLengthScore = 15;
  } else if (wordCount >= 1000) {
    contentLengthScore = 10;
  } else if (wordCount >= 500) {
    contentLengthScore = 5;
  }
  if (wordCount < 1500) {
    suggestions.push(`Content is ${wordCount} words. Aim for 1500-2500 words for better SEO.`);
  }
  
  // 2. Keyword Usage Score (0-25)
  let keywordScore = 0;
  if (focusKeyword) {
    const analysis = analyzeKeywordPlacement(content, title, focusKeyword);
    if (analysis.inTitle) keywordScore += 5;
    if (analysis.inFirstParagraph) keywordScore += 5;
    if (analysis.inHeadings) keywordScore += 5;
    if (analysis.inConclusion) keywordScore += 5;
    if (analysis.status === 'optimal') keywordScore += 5;
    
    if (!analysis.inTitle) suggestions.push('Add focus keyword to the title');
    if (!analysis.inFirstParagraph) suggestions.push('Include focus keyword in the first paragraph');
    if (!analysis.inHeadings) suggestions.push('Use focus keyword in at least one H2 heading');
    if (analysis.status === 'high') suggestions.push(`Keyword density is too high (${analysis.density}%). Reduce to 1-2%`);
    if (analysis.status === 'low') suggestions.push(`Keyword density is low (${analysis.density}%). Aim for 1-2%`);
  } else {
    suggestions.push('Add a focus keyword for better SEO targeting');
  }
  
  // 3. Heading Structure Score (0-15)
  let headingScore = 0;
  const h1Count = (content.match(/<h1[^>]*>/gi) || []).length;
  const h2Count = (content.match(/<h2[^>]*>/gi) || []).length;
  const h3Count = (content.match(/<h3[^>]*>/gi) || []).length;
  
  if (h1Count === 1) headingScore += 5;
  if (h2Count >= 3) headingScore += 5;
  if (h3Count >= 2) headingScore += 5;
  
  if (h1Count !== 1) suggestions.push('Content should have exactly one H1 tag');
  if (h2Count < 3) suggestions.push('Add more H2 subheadings (aim for 3-5)');
  
  // 4. Internal Links Score (0-15)
  let internalLinksScore = 0;
  const internalLinks = extractInternalLinks(content);
  if (internalLinks.length >= 3) {
    internalLinksScore = 15;
  } else if (internalLinks.length >= 2) {
    internalLinksScore = 10;
  } else if (internalLinks.length >= 1) {
    internalLinksScore = 5;
  }
  if (internalLinks.length < 2) {
    suggestions.push('Add 2-3 internal links to related content');
  }
  
  // 5. Readability Score (0-10)
  let readabilityScore = 0;
  const avgSentenceLength = calculateAvgSentenceLength(plainText);
  if (avgSentenceLength >= 10 && avgSentenceLength <= 20) {
    readabilityScore = 10;
  } else if (avgSentenceLength >= 8 && avgSentenceLength <= 25) {
    readabilityScore = 7;
  } else {
    readabilityScore = 3;
  }
  if (avgSentenceLength > 25) {
    suggestions.push('Sentences are too long. Aim for 15-20 words per sentence');
  }
  
  // 6. FAQ Presence Score (0-15)
  let faqScore = 0;
  const hasFaq = content.toLowerCase().includes('frequently asked') || 
                 content.toLowerCase().includes('faq') ||
                 (content.match(/<h[2-3][^>]*>[^<]*\?<\/h[2-3]>/gi) || []).length >= 3;
  if (hasFaq) {
    faqScore = 15;
  } else {
    suggestions.push('Add an FAQ section with 3-5 questions for featured snippets');
  }
  
  // Calculate overall score
  const overall = contentLengthScore + keywordScore + headingScore + 
                  internalLinksScore + readabilityScore + faqScore;
  
  return {
    overall,
    breakdown: {
      contentLength: contentLengthScore,
      keywordUsage: keywordScore,
      headingStructure: headingScore,
      internalLinks: internalLinksScore,
      readability: readabilityScore,
      faqPresence: faqScore,
    },
    suggestions,
  };
}

// ============ LINK VALIDATION ============

/**
 * Extract and validate internal links from content
 */
export function extractInternalLinks(content: string): InternalLinkValidation[] {
  const linkRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([^<]*)<\/a>/gi;
  const links: InternalLinkValidation[] = [];
  
  let match;
  while ((match = linkRegex.exec(content)) !== null) {
    const url = match[1];
    const anchorText = match[2].trim();
    
    const isInternal = url.startsWith('/') || 
                       url.includes('expert-solution') || 
                       url.includes('localhost');
    
    // Valid internal URLs for this site
    const validPaths = [
      '/services', '/services/marketing', '/services/staffing', 
      '/services/software-development', '/services/seo', '/services/transformation',
      '/services/ecommerce', '/contact', '/portfolio', '/blogs', '/about',
      '/roi-calculator'
    ];
    
    const isValid = isInternal && (
      validPaths.some(path => url.startsWith(path)) ||
      url.startsWith('/blogs/')
    );
    
    links.push({
      url,
      anchorText,
      isValid,
      isInternal,
    });
  }
  
  return links;
}

/**
 * Validate all links in content
 */
export function validateLinks(content: string): {
  valid: InternalLinkValidation[];
  invalid: InternalLinkValidation[];
  external: InternalLinkValidation[];
} {
  const allLinks = extractInternalLinks(content);
  
  return {
    valid: allLinks.filter(l => l.isInternal && l.isValid),
    invalid: allLinks.filter(l => l.isInternal && !l.isValid),
    external: allLinks.filter(l => !l.isInternal),
  };
}

// ============ IMAGE OPTIMIZATION ============

/**
 * Extract images and check for alt text
 */
export function analyzeImages(content: string): {
  total: number;
  withAlt: number;
  withoutAlt: { src: string }[];
  suggestions: string[];
} {
  const imgRegex = /<img[^>]+>/gi;
  const images = content.match(imgRegex) || [];
  
  const withoutAlt: { src: string }[] = [];
  let withAlt = 0;
  
  images.forEach(img => {
    const altMatch = img.match(/alt=["']([^"']*)["']/i);
    const srcMatch = img.match(/src=["']([^"']+)["']/i);
    
    if (altMatch && altMatch[1].trim().length > 0) {
      withAlt++;
    } else if (srcMatch) {
      withoutAlt.push({ src: srcMatch[1] });
    }
  });
  
  const suggestions: string[] = [];
  if (withoutAlt.length > 0) {
    suggestions.push(`${withoutAlt.length} image(s) missing alt text`);
  }
  if (images.length === 0) {
    suggestions.push('Add at least one relevant image to improve engagement');
  }
  
  return {
    total: images.length,
    withAlt,
    withoutAlt,
    suggestions,
  };
}

/**
 * Generate alt text suggestion based on image context
 */
export function generateAltTextSuggestion(
  imageSrc: string, 
  title: string, 
  focusKeyword?: string
): string {
  const filename = imageSrc.split('/').pop()?.split('.')[0] || '';
  const cleanFilename = filename.replace(/[-_]/g, ' ');
  
  if (focusKeyword) {
    return `${focusKeyword} - ${cleanFilename || title}`;
  }
  return cleanFilename || title;
}

// ============ SCHEMA HELPERS ============

/**
 * Extract FAQ items from content for FAQPage schema
 */
export function extractFaqItems(content: string): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  
  // Pattern 1: H3 question followed by paragraph
  const faqPattern = /<h3[^>]*>([^<]*\?)<\/h3>\s*<p[^>]*>([^<]+)<\/p>/gi;
  let match;
  
  while ((match = faqPattern.exec(content)) !== null) {
    faqs.push({
      question: match[1].trim(),
      answer: match[2].trim(),
    });
  }
  
  // Pattern 2: Look for FAQ section
  const faqSectionMatch = content.match(/frequently asked questions?|faq/i);
  if (faqSectionMatch && faqs.length === 0) {
    // Try to find question-like headings
    const questionHeadings = content.match(/<h[2-4][^>]*>([^<]*\?)<\/h[2-4]>/gi);
    if (questionHeadings) {
      questionHeadings.forEach(heading => {
        const questionMatch = heading.match(/>([^<]*\?)</);
        if (questionMatch) {
          faqs.push({
            question: questionMatch[1].trim(),
            answer: 'See content for detailed answer.',
          });
        }
      });
    }
  }
  
  return faqs;
}

/**
 * Generate FAQPage JSON-LD schema
 */
export function generateFaqSchema(faqs: { question: string; answer: string }[]): object | null {
  if (faqs.length === 0) return null;
  
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate WebPage schema
 */
export function generateWebPageSchema(
  url: string,
  title: string,
  description: string,
  datePublished?: string,
  dateModified?: string
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    url,
    name: title,
    description,
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified }),
    isPartOf: {
      '@type': 'WebSite',
      '@id': 'https://www.expertsolutionoutsourcingbpo.com/#website',
      url: 'https://www.expertsolutionoutsourcingbpo.com',
      name: 'Expert Solution Outsourcing',
    },
  };
}

// ============ TABLE OF CONTENTS ============

/**
 * Generate table of contents from headings
 */
export function generateTableOfContents(content: string): {
  id: string;
  text: string;
  level: number;
}[] {
  const headingRegex = /<h([2-4])[^>]*>([^<]+)<\/h[2-4]>/gi;
  const toc: { id: string; text: string; level: number }[] = [];
  
  let match;
  while ((match = headingRegex.exec(content)) !== null) {
    const level = parseInt(match[1]);
    const text = match[2].trim();
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    
    toc.push({ id, text, level });
  }
  
  return toc;
}

/**
 * Add IDs to headings for anchor links
 */
export function addHeadingIds(content: string): string {
  return content.replace(
    /<h([2-4])([^>]*)>([^<]+)<\/h[2-4]>/gi,
    (match, level, attrs, text) => {
      const id = text.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      // Check if id already exists in attributes
      if (attrs.includes('id=')) {
        return match;
      }
      return `<h${level}${attrs} id="${id}">${text}</h${level}>`;
    }
  );
}

// ============ UTILITY FUNCTIONS ============

function escapeRegex(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function calculateAvgSentenceLength(text: string): number {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length === 0) return 0;
  
  const totalWords = sentences.reduce((sum, sentence) => {
    return sum + sentence.split(/\s+/).filter(w => w.length > 0).length;
  }, 0);
  
  return Math.round(totalWords / sentences.length);
}

// ============ FULL SEO ANALYSIS ============

export interface FullSeoAnalysis {
  score: ContentQualityScore;
  keyword: KeywordAnalysis | null;
  links: ReturnType<typeof validateLinks>;
  images: ReturnType<typeof analyzeImages>;
  faqs: ReturnType<typeof extractFaqItems>;
  toc: ReturnType<typeof generateTableOfContents>;
  wordCount: number;
  readingTime: number;
}

/**
 * Perform full SEO analysis on content
 */
export function performFullSeoAnalysis(
  content: string,
  title: string,
  focusKeyword?: string,
  description?: string
): FullSeoAnalysis {
  const plainText = content.replace(/<[^>]*>/g, ' ');
  const words = plainText.split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));
  
  return {
    score: calculateContentQuality(content, title, focusKeyword, description),
    keyword: focusKeyword ? analyzeKeywordPlacement(content, title, focusKeyword) : null,
    links: validateLinks(content),
    images: analyzeImages(content),
    faqs: extractFaqItems(content),
    toc: generateTableOfContents(content),
    wordCount,
    readingTime,
  };
}
