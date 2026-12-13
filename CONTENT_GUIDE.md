# Content guide

This site reads portfolio content from typed files in `src/data/`. Edit the
existing records or add another record using the same shape. Keep claims
accurate, use working links, and leave optional fields out until the
information is ready to publish.

## Add a project

Open `src/data/projects.ts` and add a new object to the `projects` array. Use a
unique lowercase, hyphen-separated `slug`; it becomes the URL at
`/projects/<slug>`.

```ts
{
  slug: 'example-project',
  title: 'Example Project',
  period: { start: 'Jan 2026', end: 'Mar 2026' },
  projectType: 'Individual Project',
  featured: false,
  category: 'Web Development',
  technologies: ['TypeScript', 'React'],
  githubUrl: 'https://github.com/your-name/example-project',
  description: 'A short, factual overview shown on the project page.',
  problem: 'The problem this project set out to solve.',
  solution: 'How the project addresses that problem.',
  features: ['A specific feature or capability'],
  images: [],
  // Add optional project content when it is ready:
  // architectureDiagram: '/images/projects/example-project/architecture.png',
  // liveDemoUrl: 'https://example.com',
  // myContribution: 'A specific, verified description of your work.',
  // resultsAndAchievements: ['A measurable, verified result.'],
}
```

Keep the object inside the `projects` array, with a comma between adjacent
objects. TypeScript checks the allowed categories and field names when the
site is built. To add a new category, update `ProjectCategory` in
`src/types/portfolio.ts` as well.

### Add screenshots

1. Create a folder such as `public/images/projects/example-project/`.
2. Copy optimized `.webp`, `.png`, or `.jpg` screenshots into it.
3. Add their public paths to the project’s `images` array:

   ```ts
   images: [
     '/images/projects/example-project/dashboard.webp',
     '/images/projects/example-project/report.webp',
   ],
   ```

Use descriptive screenshots that you have permission to publish. The project
page shows a designed placeholder when the array is empty, and a fallback if
an image cannot load.

### Add an architecture diagram

Save a readable diagram under `public/images/projects/example-project/` and
set `architectureDiagram` to its root-relative public path. PNG, JPEG, and SVG
are suitable. The page links the displayed diagram so visitors can open it at
full size. If there is no diagram, leave the field unset; the page displays a
helpful placeholder.

## Update skills

Edit `src/data/skills.ts`. Add a skill to the matching group’s `skills` list,
or add a group using one of the `SkillCategory` values in
`src/types/portfolio.ts`. Skills are displayed on the home page.

## Update experience

Edit `src/data/experience.ts`. Each experience has a unique `id`, `role`,
`organization`, `period` (`start` and `end` labels), and a list of factual
`highlights`. Use the date wording you want visitors to see.

## Add certifications

Edit `src/data/certifications.ts`. Add a unique `id` and the certification
`name`. You can optionally add:

- `image`: a public path to an image of the certificate.
- `verificationUrl`: a public verification page.

Only add links and certificate images that are safe to share publicly.

## Add achievements

Edit `src/data/achievements.ts`. Each record has a unique `id` and a concise,
verifiable `statement`.

## Add future blog posts or publications

Blog posts and publications are not currently part of the site’s data model.
To add them later, create a typed data file (for example
`src/data/publications.ts`), add an appropriate interface in
`src/types/portfolio.ts`, and build a page or home-page section that renders
those records. Add a route in `src/App.tsx` if each item needs its own page.
Keep author, publication date, and external links accurate.

## Update social links

Edit `src/data/socialLinks.ts`, keeping each URL as a full `https://` link.
`SocialPlatform` currently supports `LinkedIn`, `GitHub`, and `LeetCode`.
When adding another platform, also extend `SocialPlatform` and update
`BrandIcon` in `src/components/icons/BrandIcons.tsx` so the correct icon is
shown.

## Add a profile photo

Save a square, optimized portrait as
`public/images/profile-photo.webp` (create `public/images/` if it does not
exist). The home page loads it from `/images/profile-photo.webp`; if the file
is missing or cannot load, it displays an initials placeholder instead.

## Replace the resume

Put the updated PDF at:

```text
public/resume/Sanjay_GV_Resume.pdf
```

Create the `public/resume/` folder if it does not exist. Keep the filename
unchanged so the resume link at `/resume/Sanjay_GV_Resume.pdf` continues to
work. If you choose a different filename, update `resumePath` in
`src/data/profile.ts` to match.

## Check your edits

From the project folder run:

```sh
npm run build
npm run lint
```
