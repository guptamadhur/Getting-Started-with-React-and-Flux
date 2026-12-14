# React and Flux course manager

Browse, create, edit and delete courses. The UI uses React 17 to match Flux 4's peer dependency, Bootstrap 5 for layout and Vite 8 for development and builds.

## Run locally

Use Node.js 24.15 or newer in the 24.x series. If you use nvm, run `nvm install` in the repository to select the version from `.nvmrc`.

```sh
npm ci
npm start
```

Open [Courses](http://localhost:3000/courses). The launcher starts Vite and a sample API on port 3001. Each start rebuilds the sample database. Copy any edits you want to keep before restarting.

For a separate backend, run `npm run start:dev` with `REACT_APP_API_URL` set to its base URL. Supply that variable at build time as well. The API should expose `/courses` and `/authors`.

## Verify and build

Run `npm test` for regression tests and `npm run build` for the production files in `build/`.
The store test covers adding, updating and removing a course. In the browser, save a course with an author and category, reopen it from the list and verify that edits appear before deleting it.

## npm cache settings

If npm reports an unknown `cache-dir` environment option, remove `npm_config_cache_dir` or `NPM_CONFIG_CACHE_DIR` from the shell or CI job that starts npm. Use `npm_config_cache` for a custom cache location. Check the effective directory with `npm config get cache`.
