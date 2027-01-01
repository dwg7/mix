`index.js` is the equat reader (`@equat/reader`) and MapLibre bridge
(`@equat/maplibre`) from [hfu/equat](https://github.com/hfu/equat)
(CC0-1.0), bundled with pmtiles (BSD-3-Clause) into one ES module.
It loads the default A map bundles and any explicit `.equat` override.

To rebuild:

```sh
git clone https://github.com/hfu/equat
mkdir build && cd build && npm init -y && npm i --ignore-scripts esbuild pmtiles@4.5.0
cat > entry.ts <<'ENTRY'
export { open, EquatArchive } from "../equat/packages/reader/src/index.ts";
export { equatArchiveOptions, addEquatBundle } from "../equat/packages/maplibre/src/index.ts";
ENTRY
./node_modules/.bin/esbuild entry.ts --bundle --format=esm --platform=browser \
  --target=es2022 --minify \
  --alias:@equat/core=../equat/packages/core/src/index.ts \
  --alias:@equat/reader=../equat/packages/reader/src/index.ts \
  --alias:pmtiles=./node_modules/pmtiles/dist/esm/index.js \
  --external:node:* --outfile=index.js
```

sha256 of `index.js`:
`55c5e09dea4d81df5b8c1b6f62727ceb498f366c176f860c967cb3ad36feb59b`

Built from hfu/equat `d7b2ce6` with esbuild 0.28.2.
