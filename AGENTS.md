# Agent Guidelines

## Commands
- `bun dev` - Start development server
- `bun run build` - Build for production  
- `bun run lint` - Run ESLint
- `bun start` - Start production server
- No test framework configured - add tests if needed

## Code Style
- **Framework**: Next.js 16 with App Router, React 19, TypeScript
- **Styling**: Tailwind CSS v4 with shadcn/ui components (new-york style, lucide icons)
- **Imports**: Use `@/*` path aliases, group external imports first, then internal imports
- **Components**: Use shadcn/ui patterns with class-variance-authority, follow new-york style
- **Utilities**: Use `cn()` from `@/lib/utils` for className merging
- **TypeScript**: Strict mode enabled, prefer explicit types, use Zod for validation
- **Database**: Drizzle ORM with libsql client, schema in `src/lib/db/schema.ts`
- **Error Handling**: Use try-catch blocks, return proper error responses in API routes
- **Naming**: kebab-case for files, PascalCase for components, camelCase for variables
- **File Structure**: App Router in `src/app/`, components in `src/components/`, lib in `src/lib/`
- **3D**: Use @react-three/fiber and @react-three/drei for 3D components

## Git Workflow
- **NEVER commit changes unless explicitly prompted by the user**
- Only create commits when the user specifically asks for it
- Wait for explicit user instruction before running `git commit` or `git push`
- Always ask for confirmation before making git operations