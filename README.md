# Kirby Vite UnoCSS Kit

A [Kirby](https://getkirby.com) starter kit with [Vite](https://vite.dev) and [UnoCSS](https://github.com/unocss/unocss) pre-wired – a sensible baseline for new projects.

## Key Features

- ⚡️ [Vite](https://vite.dev) – with all its bells and whistles
- 🎨 [UnoCSS](https://github.com/unocss/unocss) – on-demand atomic CSS engine similar to Tailwind CSS
- 📑 [Module system](./src/modules) inspired by Nuxt
- 💡 [On-demand template loading](./src/templates) based on the current page template
- 🪄 Page reload on PHP snippet/template changes
- 🤹‍♀️ [Pure CSS icons](https://unocss.dev/presets/icons) – use any icon as a single class
- 📐 One set of breakpoints for UnoCSS variants and CSS custom media
- 🖼️ [Responsive WebP images](./site/snippets/blocks/image.php) in image blocks
- 🔒 Public folder setup – the web server only serves `public/`
- 🔍 SEO-friendly defaults – [meta tags](https://kirby.tools/docs/helpers/meta-tags), `robots.txt`, and a [sitemap](https://kirby.tools/docs/helpers/sitemap)
- 🦾 TypeScript, of course

## Why UnoCSS

**tl;dr**: Write CSS like you always did, while getting the benefits of a utility-first framework.

UnoCSS is an atomic CSS engine without core utilities: every rule comes from a preset, and only the classes your files use end up in the CSS. The kit ships the [Wind4 preset](https://unocss.dev/presets/wind4) for Tailwind CSS 4 utilities, plus the [icons](https://unocss.dev/presets/icons) and [typography](https://unocss.dev/presets/typography) presets. For the story behind UnoCSS, see [Reimagine Atomic CSS](https://antfu.me/posts/reimagine-atomic-css) by its author, Anthony Fu.

## How It Works

When running `pnpm run dev`:

1. The [UnoCSS CLI](https://unocss.dev/integrations/cli) runs in watch mode. It scans the globs defined in [`uno.config.ts`](./uno.config.ts) – `site/{snippets,templates}/**/*` and `src/**/*.ts` by default – collects every utility class, and writes the result to `src/styles/uno.css`. Any change to a matched file triggers a regeneration.

2. In parallel, Vite's dev server builds the JavaScript entry and [`main.css`](./src/styles/main.css), which imports `uno.css`. HMR handles every change to TS, `main.css`, or `uno.css`.

   Both processes run as tasks of [dekit](https://dekit.run/docs), configured in [`dekit.yaml`](./dekit.yaml).

3. A full page reload fires whenever a PHP snippet or template changes, so layout edits show up without a manual refresh.

## Installation

The kit requires PHP 8.3 or later, Composer, Node.js 24 or later, and pnpm.

1. Duplicate the [`.env.development.example`](./.env.development.example) as `.env`, which turns on Kirby's debug mode:

   ```bash
   cp .env.development.example .env
   ```

2. Install Node dependencies:

   ```bash
   pnpm install
   ```

3. Install Composer dependencies:

   ```bash
   composer install
   ```

## Configuration

All rules, shortcuts, and presets live in [`uno.config.ts`](./uno.config.ts). The kit ships with one shortcut as an example:

```ts
export default defineConfig<Theme>({
  // …
  shortcuts: [{ box: 'max-w-7xl mx-auto bg-gray-100 rounded-md shadow-sm p-4' }],
})
```

The breakpoints live in [`src/breakpoints.ts`](./src/breakpoints.ts) as px widths. UnoCSS variants such as `md:` read them, and every stylesheet gets a matching pair of custom media – `--md` matches from 768px up, `--below-md` below it:

```css
.sidebar {
  @media (--md) {
    display: block;
  }

  @media (--below-md) {
    display: none;
  }
}
```

## Usage

### Development

1. Start the dev server:

   ```bash
   pnpm run dev
   ```

   In dekit's console, `q` then `d` leaves the tasks running in the background until `pnpm exec dekit down`; `q` twice stops them.

2. Run the built-in PHP server, or a dev server like [Laravel Valet](https://laravel.com/docs/valet):

   ```bash
   composer start
   ```

   Open `http://localhost:8000` – or your Valet domain – and `/panel` to create the first admin account.

Kirby loads the assets from the Vite dev server at `localhost:5173`. When that port is taken, Vite exits instead of moving to another port, since the page would not find the assets there.

### Production

Build the frontend assets for production:

```bash
pnpm run build
```

With `KIRBY_CACHE=true`, wipe the page cache after each build – cached pages link the previous build's assets, which the build deletes:

```bash
rm -rf storage/cache/<your-website>
```

### Deployment

Point the web server's document root at `public/`; `site/`, `storage/`, and `vendor/` stay outside it. Create the server's `.env` from [`.env.production.example`](./.env.production.example) – without a `.env` file, every request fails with `Unable to read any of the environment file(s) at [...]`.

> [!TIP]
> For Apache web servers: If the site runs in a subfolder, set `RewriteBase` in [`.htaccess`](./public/.htaccess) to that folder, or links break.

## License

[MIT](./LICENSE) License © 2021-PRESENT [Johann Schopplich](https://github.com/johannschopplich)
