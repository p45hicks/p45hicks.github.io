## Repository purpose

- Build and deploy a GitHub pages static web site
- Help me learn React and TailwindCSS

## Tech Stack

- Framework: React
- Language: Typescript
- Package Manager: bun
- Runtime: bun (attempt `bun --bun` if incorrect Node version is reported)

## Common commands

- Install deps: `bun install`
- Typecheck: `bun run typecheck`
- Build: `bun run build`
- Lint: `bun run lint`
- Validate `packages/site/resume.json` against the JSON Resume schema: `bun run validate:resume`. CI runs it on PRs and before publishing. The schema rejects words such as "present" as dates: omit `endDate` for a current job
- Run tests: `bun test`
- Find untested behaviour: `bun test --coverage`
- Run tests matching a name: `bun test --test-name-pattern "pattern"`

## Testing Guidelines

- Use TDD: create small, understandable, self-documenting tests for all new component code and present these tests to elicit confirmation of approach from me
- Tests should be deterministic and isolated
- Tests define behaviour. They live in separate packages (`test/*`), and import packages only through their `exports`, knowing nothing about private details. Every exported class or function, and every public method, is a public interface: list its module in `exports` and test it. A refactor that keeps behaviour the same shouldn't need test changes

### ✅ Always
- Run linting and testing before committing
- List only human authors in git commits

### ⚠️ Ask First
- Adding new dependencies

### 🚫 Never
- Commit secrets or `.env` files
- Force push to main
