<img align="right" src="assets/plates/kraftllieLogo.png" alt="Kraftllie mascot" width="120">

# Kraftllie

Kraftllie is a gallery of handmade crochet keychains, flowers, charms, and personalized gifts. Visitors can filter pieces by category, open a larger photo, and choose **Ask about this piece** to start a custom request.

The form fills in the piece name and keeps the visitor’s notes while they browse. **Copy request** copies the draft to the clipboard. The visitor then pastes it into Facebook or Instagram and sends the message there.

Built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4. Supabase provides the gallery data and photos.

## Run locally

The site has been tested with Node.js 22.16 and npm 10. You'll also need access to the existing Supabase project. This repository doesn't include a database setup script.

### 1. Install dependencies

```sh
git clone https://github.com/MinaMitang/kraftllie-website.git
cd kraftllie-website
npm ci
```

If you already have the repository, run `npm ci` from the folder containing `package.json`.

### 2. Connect the gallery

Create `.env.local` beside `package.json` and fill in both values from the Supabase project's [Connect dialog](https://supabase.com/docs/guides/getting-started/api-keys). If your existing `.env` already defines both variables, skip this step.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

Keep environment files out of Git. Use only a publishable key for `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Never put a secret or service role key in a `NEXT_PUBLIC_` variable.

### 3. Start the site

```sh
npm run dev
```

Open the [homepage](http://localhost:3000) or [gallery](http://localhost:3000/creations). Restart the development server after changing environment variables.

## Update the site

| What to change | Where to edit |
| --- | --- |
| Homepage, sample work, and social links | [app/page.tsx](app/page.tsx) |
| Sticky header and navigation | [app/SiteHeader.tsx](app/SiteHeader.tsx) |
| Gallery filters and layout | [app/creations/page.tsx](app/creations/page.tsx) |
| Custom request template and copy button | [app/CopyRequest.tsx](app/CopyRequest.tsx) |
| Page title, description, and fonts | [app/layout.tsx](app/layout.tsx) |
| Browser tab icon | [app/icon.png](app/icon.png) |

### Add a gallery piece

1. In Supabase, create a row in `products` and choose a category from `categories`.
2. Upload the photos to the `crochet` storage bucket. Link them to the product in `product_images` using each photo's `image_path` and `alt_text`. The lowest `sort_order` sets the cover photo.
3. Set `published` to `true` on the product and check it in the gallery.

## Deploy from GitHub to Netlify

1. In Netlify, [import a Git repository](https://docs.netlify.com/start/quickstarts/deploy-from-repository/) and select `MinaMitang/kraftllie-website` on GitHub.
2. Choose `main` as the production branch. Leave the base directory blank, use `npm run build` as the build command, and set the [publish directory](https://docs.netlify.com/snippets/frameworks/nextjs-config-values/) to `.next`.
3. Add both Supabase values under [Environment variables](https://docs.netlify.com/build/environment-variables/get-started/) before the first build. Redeploy after changing either value.
4. Publish and open `/creations` on the deployed site. Check that photos load and **Ask about this piece** fills in the correct name. Check visitor access before sharing the site publicly.

Once connected, pushes to `main` trigger a new deployment. To check a release locally, stop the development server and run the following commands in order.

```sh
npm run lint -- app lib
npm run build
npm start
```
