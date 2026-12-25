# Break this page

A small ceramics shop that visitors break themselves with switches. The faults are deliberate and the delays are simulated.

## Run

```sh
npm install
npm run dev
```

`npm run lint`, `npm test` and `npm run build` run the checks.

The contact button next to the results opens the address from `VITE_CONTACT_URL` in `.env.production`.

Every push to `main` publishes the page at https://jynq.github.io/broken-page/.

## Add a fault

1. Create a folder in `src/faults` that exports `defineFault({ id, shopClassName, ShopEffect })`.
2. Add it to `src/faults/registry.ts`.
3. Add its texts under `faults` in every file in `src/locales`.
