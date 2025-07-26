# Rolldown compatibility bug reproduction

In Rollup, during `generateBundle`, I could change the `fileName` of a chunk, and it would be reflected in the output. However, in Rolldown, this change does not take effect.

## Reproduction

1. Clone the repository:

   ```sh
   git clone https://github.com/maxpatiiuk/rolldown-generate-bundle
   cd rolldown-generate-bundle
   ```

2. Install rolldown and rollup dependencies:

   ```sh
   npm install
   ```

3. Build

   ```sh
   npx rolldown -c
   npx rollup -c
   ```

4. See that `dist-rollup/` contains `index-renamed.js` (expected). See that `dist-rolldown/` contains `index.js` (unexpected).

## Use case

TLDR: I don't yet know the chunk file name at the `config()` stage - I know it by the `generateBundle` stage.

I am a web component framework author. The frameworks creates an entrypoint for each web component based on the web component tag name. The tag name is written inside the component source code.

During the `config()` stage I run `readdir()` to find the list of web component entrypoint files and pass such list to `lib.entries` in Vite (which is then passed to Rollup/Rolldown as `input`).

During transform stage, I collect information about each web component, including the tag name.

Later, during the `generateBundle` stage, I rename each chunk (and its references) to use the web component tag name instead of the original source code file name.

If this is not possible in Rolldown, I would either need to rename the files after Rolldown prints them to disk (tricky as that may conflict with other plugins) or reachitect the framework to parse each file and extract the tag name during the `config()` stage.
