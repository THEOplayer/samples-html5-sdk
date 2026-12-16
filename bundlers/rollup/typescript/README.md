# OptiView Player with Rollup and TypeScript

This sample shows how to bundle the OptiView Player Web SDK from the [`theoplayer`](https://www.npmjs.com/package/theoplayer) npm package with [Rollup](https://rollupjs.org/) in TypeScript.

## Requirements
* [Node.js](https://nodejs.org/) 22.12 or later
* An OptiView Player license for domains other than _localhost_. Get one on the [THEOportal](https://portal.theoplayer.com).

## Running this sample
1. In this folder, install the dependencies:
   ```sh
   npm install
   ```
   This installs the latest OptiView Player 11.x release, and the latest Web UI 2.x release, because `package.json` depends on `theoplayer` `^11` and `@theoplayer/web-ui` `^2`.
2. Set your license string in `LICENSE` in [`bundlers/util/constants.js`](../../util/constants.js). An empty license only allows playback on _localhost_.
3. Build and serve the sample:
* `npm run build` creates a production build in `dist/`.
* `npm run serve` serves `dist/`. Open the localhost URL printed in the terminal; the port changes if the catalog is already running on 8080.

## How it works
* `src/index.html` contains the `<theoplayer-default-ui>` element. The entry module imports [OptiView Web UI](https://www.npmjs.com/package/@theoplayer/web-ui) to register it, then sets its configuration and source.
* The `copyPlayerFiles` plugin in `rollup.config.js` copies the player files from `node_modules/theoplayer` to `dist/vendor/theoplayer/`. The player loads its workers and other files from there at runtime.
* See `rollup.config.js` for the Rollup configuration.

The TypeScript compiler is pinned to 6.x, because the TypeScript plugin for Rollup does not support TypeScript 7 yet.

## Documentation
* [Getting started on Web](https://optiview.dolby.com/docs/theoplayer/getting-started/sdks/web/getting-started/)
* [Live examples](https://optiview.dolby.com/docs/theoplayer/examples/)
* [All bundler samples](../../README.md)
