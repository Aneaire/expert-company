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

## Git Workflow
- **NEVER commit unless explicitly prompted by the user**
- Only create commits when user specifically asks
- Wait for explicit instruction before `git commit` or `git push`
- Always ask for confirmation before git operations
- Do not commit or push if not prompted to