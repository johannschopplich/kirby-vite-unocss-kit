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
- 🔍 SEO-friendly defaults – [meta tags](https://kirby.tools/docs/helpers/meta-tags), `robots.txt`, and a [sitemap](https://kirby.tools/docs/helpers/sitemap)
- 🦾 TypeScript, of course

## Why UnoCSS

**tl;dr**: Write CSS like you always did, while getting the benefits of a utility-first framework.

To quote [Anthony Fu](https://antfu.me), the author of UnoCSS:

> UnoCSS is an atomic-CSS engine instead of a framework. Everything is designed with flexibility and performance in mind. In UnoCSS, there are no core utilities; all functionalities are provided via presets.
>
> By default, UnoCSS applies the default preset. Which provides a common superset of the popular utilities-first framework, including Tailwind CSS, Windi CSS, Bootstrap, Tachyons, etc.

For the story behind UnoCSS, see the blog post [Reimagine Atomic CSS](https://antfu.me/posts/reimagine-atomic-css).

## How It Works

When running `pnpm run dev`:

1. The [UnoCSS CLI](https://unocss.dev/integrations/cli) runs in watch mode. It scans the globs defined in [`uno.config.ts`](./uno.config.ts) – `site/{snippets,templates}/**/*` and `src/**/*.ts` by default – collects every utility class, and writes the result to `src/styles/uno.css`. Any change to a matched file triggers a regeneration.

2. In parallel, Vite's dev server builds the JavaScript entry and [`main.css`](./src/styles/main.css), which imports `uno.css`. HMR handles every change to TS, `main.css`, or `uno.css`.

   Both processes run as tasks of [dekit](https://dekit.run/docs), configured in [`dekit.yaml`](./dekit.yaml).

3. A full page reload fires whenever a PHP snippet or template changes, so layout edits show up without a manual refresh.

## Installation

The kit requires PHP 8.3 or later, Composer, Node.js 24 or later, and pnpm.

1. Duplicate the [`.env.development.example`](./.env.development.example) as `.env`:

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

Kirby loads the assets from the Vite dev server at `localhost:5173`. When that port is taken, Vite exits instead of moving to another port, since the page would not find the assets there.

### Production

Build the frontend assets for production:

```bash
pnpm run build
```

If you have caching enabled, wipe the cache after each build:

```bash
rm -rf storage/cache/<your-website>
```

### Deployment

> [!TIP]
> For Apache web servers: If the site runs in a subfolder, set `RewriteBase` in [`.htaccess`](./public/.htaccess) to that folder, or links break.

## License

[MIT](./LICENSE) License © 2021-PRESENT [Johann Schopplich](https://github.com/johannschopplich)
