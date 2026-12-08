import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
// ADDED (harness, 2026-12-08): the Components and surfaces sub-pages run in this app too. Each one
// (and each variant) needs its own root providers, so the URL path picks the app to bootstrap; "/" is
// the main page, unchanged. See src/subpages/harness.ts.
import { parsePath, SUBPAGE_META } from './subpages/harness';
import { SUBPAGES } from './subpages';

const [subId, variantId] = parsePath(location.pathname); // ADDED: harness dispatch
const page = SUBPAGES.find((p) => p.id === subId); // ADDED: harness dispatch
const variant = page && (page.variants.find((v) => v.id === variantId) ?? page.variants[0]); // ADDED: harness dispatch

if (page && variant) {
  // ADDED: a sub-page: its own root app config.
  variant
    .load()
    .then(({ config, root }) =>
      bootstrapApplication(root, {
        providers: [
          ...config.providers,
          {
            provide: SUBPAGE_META,
            useValue: {
              page: page.id,
              title: page.title,
              variants: page.variants.map(({ id, label }) => ({ id, label })),
              active: variant.id,
              note: variant.note,
            },
          },
        ],
      }),
    )
    .catch((err) => console.error(err));
} else {
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
}
