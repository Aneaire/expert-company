# Agent Guidelines

## Commands
- `bun dev` - Start development server
- `bun run build` - Build for production  
- `bun run lint` - Run ESLint
- No test framework configured - add tests if needed

## Code Style
- **Framework**: Next.js 16 with App Router, React 19, TypeScript
- **Styling**: Tailwind CSS v4 with shadcn/ui components
- **Imports**: Use `@/*` path aliases, group external imports first
- **Components**: Use shadcn/ui patterns with class-variance-authority
- **Utilities**: Use `cn()` from `@/lib/utils` for className merging
- **TypeScript**: Strict mode enabled, prefer explicit types
- **Formatting**: Follow ESLint Next.js config rules
- **File Structure**: App Router in `src/app/`, components in `src/components/`