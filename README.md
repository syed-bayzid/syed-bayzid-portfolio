# Syed Bayzid — Portfolio

Personal portfolio built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS v4**.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Before you publish (TODO)

- `public/resume.pdf` — add your resume PDF here (the **Get Resume** button downloads it).
- `src/data/seed.ts` — put your real email, LinkedIn and Facebook links, and live demo links for projects (`links.live`).

## Demo database

`src/lib/db.ts` is a tiny in-memory database built with a generic `Collection<T>` class.
Seed data lives in `src/data/seed.ts`. API routes:

| Route | Method | What it does |
| --- | --- | --- |
| `/api/projects?status=live` | GET | List projects (optional filter) |
| `/api/skills` | GET | List skills |
| `/api/contact` | POST | Save a contact message (validated) |
| `/api/contact` | GET | Count saved messages |

Data resets when the server restarts. Swap `Collection<T>` for MongoDB later to make it permanent.

## TypeScript concepts used

| Concept | Where |
| --- | --- |
| Types | `src/types/index.ts` (top) |
| Interfaces | `Skill`, `Project`, `Service`, `ContactInput` |
| Type Aliases | `ID`, `Url`, `Timestamps` |
| Interface vs Type | `Developer extends Person` vs `WithTimestamps<T>` |
| Type Assertion | `as Partial<ContactInput>` in `api/contact/route.ts`, `as Filter[]` in `Projects.tsx` |
| Functions | `src/lib/utils.ts` |
| Union Types | `ID`, `ApiResponse<T>`, `Filter` |
| Intersection Types | `WithTimestamps<T> = T & Timestamps` |
| Generics | `Collection<T>`, `ApiResponse<T>`, `groupBy<T, K>` |
| Enums | `SkillCategory`, `SkillLevel` |
| Optional Chaining & Nullish Coalescing | `validateContact`, `project.links?.live`, `globalForDb.__db ??` |
| Literal Types | `ProjectStatus`, `NavLabel`, `FormStatus` |
| Tuples | `Stat`, `SocialLink`, `validateContact` return value |

## Colors

Recruiter-friendly palette: navy `#0F172A` (trust), blue `#2563EB` (action), teal `#0D9488` (accent), on a clean white/slate background.
