# Sanjay G V — Portfolio

A responsive portfolio built with React, TypeScript, Vite, Tailwind CSS, and
React Router. Project and profile content is maintained in typed files under
`src/data/`.

## Local setup

1. Install Node.js and npm.
2. Clone this repository and open its folder in a terminal.
3. Install dependencies:

   ```sh
   npm install
   ```

4. Start the development server:

   ```sh
   npm run dev
   ```

   Open the local URL printed by Vite.

## Build and checks

Create a production build:

```sh
npm run build
```

Run the linter:

```sh
npm run lint
```

To preview the production build locally:

```sh
npm run build
npm run preview
```

The generated site is written to `dist/`.

## Deploy to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the Vite defaults, or set these project settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Deploy. The included `vercel.json` sends app routes (including
   `/projects/:slug`) to the Vite entry page so direct links and page refreshes
   work.
5. After deployment, open the live site and test a project detail URL directly.

For content updates, see [CONTENT_GUIDE.md](./CONTENT_GUIDE.md).
