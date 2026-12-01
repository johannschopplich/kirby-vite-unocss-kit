# Templates

Every `.ts` file in this directory becomes its own chunk, loaded only on pages whose intended template has the same name: `home.ts` runs on pages with the `home` template. Export the code to run as the default function:

```ts
export default async function () {
  // Do something
}
```

The layout snippet writes the template name to the `body` tag, where `main.ts` reads it:

```php
<body data-template="<?= $page->intendedTemplate()->name() ?>">
```
