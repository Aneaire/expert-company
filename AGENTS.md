# Agent Guidelines

## Commands 
- `bun dev` - Start development server (Turbopack)
- `bun run build` - Build for production (runs TypeScript check)
- `bun run lint` - Run ESLint (Next.js config)
- `bun start` - Start production server
- No test framework configured - add Vitest/Jest if needed for running single tests

## Code Style
- **Framework**: Next.js 16 App Router, React 19, TypeScript (strict mode)
- **Styling**: Tailwind CSS v4, shadcn/ui (new-york), lucide icons, class-variance-authority
- **Imports**: `@/*` aliases, external imports first, then internal (blank line separator)
- **Formatting**: ESLint (no Prettier), 2-space indentation, single quotes for JSX
- **Components**: PascalCase, functional with hooks, use `cn()` for class merging
- **Types**: Explicit types preferred, Zod for validation, avoid `any`
- **Database**: Drizzle ORM with Turso (libsql), schema in `src/lib/db/schema.ts`
- **API Routes**: try-catch blocks, NextResponse.json with status codes, console.error for logging
- **Error Handling**: Descriptive error messages, proper HTTP status codes
- **Naming**: kebab-case files, PascalCase components/functions, camelCase variables
- **File Structure**: `src/app/` (App Router), `src/components/`, `src/lib/`, `src/components/ui/`
- **3D**: @react-three/fiber + @react-three/drei for 3D components

## AI Assistance Feature
- **Purpose**: AI-powered chat assistant in bottom-right corner for user navigation and support
- **Main Files**:
  - `/src/components/live-chat.tsx` - Chat interface component
  - `/src/app/api/ai-chat/route.ts` - AI backend API route
  - `/docs/services-contact.md` - Service contact information context
  - `/docs/site-structure.md` - Site navigation guide context
- **Email Address**: Always use `support@expertsolutionoutsourcingbpo.com` (NOT department-specific emails)
- **AI Model**: Gemini (fallback chain: gemini-2.0-flash-exp → gemini-1.5-flash → gemini-1.5-pro → gemini-pro)
- **Features**:
  - Suggested questions on first message
  - Markdown support (bold, italic, code, line breaks, clickable links)
  - Context about all 6 services with metrics
  - Navigation guidance for entire site structure
  - Contact information for routing inquiries

**When Making Changes, Update AI If:**
- Adding new services → Update `/docs/services-contact.md` and AI prompt in `/src/app/api/ai-chat/route.ts`
- Adding new pages → Update `/docs/site-structure.md` and AI prompt (IMPORTANT: AI must know about new pages to help visitors navigate)
- Adding admin pages → Update `/src/app/admin/page.tsx` with new admin page info
- Changing contact information → Update email in `/docs/services-contact.md`, `/docs/site-structure.md`, AI prompt, and error messages
- Modifying service details/metrics → Update AI prompt with new information
- Adding new sections to site → Update navigation guide in `/docs/site-structure.md`
- Changing company branding/structure → Update all documentation files

**AI Context Files to Monitor:**
- `/docs/services-contact.md` - All service and contact information
- `/docs/site-structure.md` - Complete site navigation guide
- `/src/app/api/ai-chat/route.ts` - Contains AI system prompt and context
- `/src/app/admin/page.tsx` - Admin dashboard listing all admin pages

**Important Notes:**
- AI always directs users to `support@expertsolutionoutsourcingbpo.com` for ALL inquiries
- Do NOT create department-specific email addresses in AI responses
- AI is trained on 6 services: Digital Marketing, Global Staffing, Web Development, SEO, Business Transformation, E-commerce
- AI can provide navigation help, service information, and contact routing
- API key is in `.env.local` as `GEMINI_API_KEY`
- Free tier quotas may be exceeded - provides fallback message with contact email

## Admin Dashboard
- **Purpose**: Central hub for all admin tools and pages
- **Location**: `/src/app/admin/page.tsx`
- **Features**: Overview of all admin-accessible pages with descriptions
- **Current Admin Pages**:
  - `/admin` - Admin Dashboard (overview)
  - `/admin/chat` - Live Chat Management
  - `/admin/generate-blogs` - AI Blog Generator
- **Adding New Admin Pages**: Add to `/src/app/admin/page.tsx` in the `adminPages` array with:
  - title: Page name
  - description: Brief description of functionality
  - icon: Lucide icon component
  - href: Page URL path
  - color: Gradient color (e.g., "from-indigo-500 to-purple-500")
  - status: "active" or "coming-soon"

## Git Workflow
- **NEVER commit unless explicitly prompted by the user**
- Only create commits when user specifically asks
- Wait for explicit instruction before `git commit` or `git push`
- Always ask for confirmation before git operations
- Do not commit or push if not prompted to
