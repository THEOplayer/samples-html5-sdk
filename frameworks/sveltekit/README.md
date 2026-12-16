# OptiView Player with SvelteKit

A SvelteKit 3 app with Svelte 5 that shows OptiView Player with [OptiView Web UI](https://www.npmjs.com/package/@theoplayer/web-ui).

This sample is a separate npm project, so the root `npm start` of this repository does not build or serve it. You can copy this folder out of the repository and use it as a starting point.

## Running this sample

1. Install [Node.js](https://nodejs.org/) 22.17 or later.
2. In this folder, install the dependencies:
   ```sh
   npm install
   ```
   This gets the latest OptiView Player 11.x release from the [`theoplayer`](https://www.npmjs.com/package/theoplayer) npm package and OptiView Web UI 2.x from [`@theoplayer/web-ui`](https://www.npmjs.com/package/@theoplayer/web-ui).
3. Start the dev server:
   ```sh
   npm run dev
   ```
   Open the localhost URL printed in the terminal.

To make a production build and serve it locally:
```sh
npm run build
npm run preview
```
Open the localhost URL printed in the terminal.
`npm run build` also type-checks the app with `svelte-check`.

## About the player implementation

* [`src/routes/+page.svelte`](src/routes/+page.svelte) prerenders `<theoplayer-default-ui>` with `configuration` and `source` attributes. The component imports `@theoplayer/web-ui` inside `onMount` to register the element in the browser. The element destroys the player when it leaves the DOM. Set your license in the `LICENSE` constant in this file.
* The player loads extra files, such as the transmuxer worker, from `libraryLocation`. Before `npm run dev` and `npm run build`, [`scripts/copy-theoplayer.mjs`](scripts/copy-theoplayer.mjs) copies the files from `node_modules/theoplayer` to `static/vendor/theoplayer/`. The component sets `libraryLocation` to `/vendor/theoplayer/`. The copied files are not committed. If you serve the app from a subpath, change `libraryLocation` to match.
* The app uses `@sveltejs/adapter-static` and [`src/routes/+layout.ts`](src/routes/+layout.ts) prerenders it, so `npm run build` writes a static site to `build/`. To deploy it with server rendering, pick another [adapter](https://svelte.dev/docs/kit/adapters).

The SvelteKit tooling accepts TypeScript 6 or 7.1 and later. This sample uses 6.x because the current stable TypeScript 7 release is 7.0.

## License

Without a license, OptiView Player only plays on `localhost`. To play on other domains, get a license for the Web SDK on [THEOportal](https://portal.theoplayer.com) and set it in the `LICENSE` constant described above.

This sample falls under the license defined in https://github.com/THEOplayer/license-and-disclaimer.

## Documentation

* [OptiView Web UI](https://github.com/THEOplayer/web-ui)
* [Getting started on Web](https://optiview.dolby.com/docs/theoplayer/getting-started/sdks/web/getting-started/)
* [OptiView Player examples](https://optiview.dolby.com/docs/theoplayer/examples/)
