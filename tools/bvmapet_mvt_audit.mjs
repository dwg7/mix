// Run the pinned bvmapet bake on MVT with its original tile selection and stitcher.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire, registerHooks } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gunzipSync } from "node:zlib";

// Usage: node tools/bvmapet_mvt_audit.mjs CHECKOUT RUN_DIR [W,S,E,N]
const [checkout, output, bbox = "141.3445,43.0527,141.3667,43.0690"] = process.argv.slice(2);
if (!checkout || !output) {
  throw new Error("Usage: node tools/bvmapet_mvt_audit.mjs CHECKOUT RUN_DIR [W,S,E,N]");
}
const run = resolve(output);
mkdirSync(run, { recursive: true });
const require = createRequire(join(run, "package.json"));
const { VectorTile } = await import(pathToFileURL(require.resolve("@mapbox/vector-tile")).href);
const { default: Pbf } = await import(pathToFileURL(require.resolve("pbf")).href);
const baker = resolve(checkout, "tools/bake.mjs");
const bakerUrl = pathToFileURL(baker).href;
const decoderUrl = "data:text/javascript,export default globalThis.mixDecodeMvt";
const cache = join(run, "source-cache");

// The baker expects the MLT decoder's point objects, integer north-origin
// coordinates and geometry types. MVT 1/2/3 maps to MLT 0/1/2 in this API.
globalThis.mixDecodeMvt = (bytes) => {
  const data = bytes[0] === 0x1f && bytes[1] === 0x8b ? gunzipSync(bytes) : bytes;
  const tile = new VectorTile(new Pbf(data));
  return Object.values(tile.layers).map((layer) => ({
    name: layer.name,
    extent: layer.extent,
    getFeatures() {
      return Array.from({ length: layer.length }, (_, index) => {
        const feature = layer.feature(index);
        if (feature.type < 1 || feature.type > 3 || feature.type === undefined) {
          throw new Error("Unsupported MVT geometry type");
        }
        if (feature.id !== undefined && !Number.isSafeInteger(feature.id)) {
          throw new Error("MVT ID cannot be represented exactly");
        }
        return {
          id: feature.id,
          properties: feature.properties,
          geometry: { type: feature.type - 1, coordinates: feature.loadGeometry() },
        };
      });
    },
  }));
};

function writeJson(name, value) {
  writeFileSync(join(run, name), JSON.stringify(value) + "\n");
}
globalThis.mixAuditSelection = (zoom, tiles, fetched) => {
  writeJson("source-tiles.json", { zoom, requested: tiles, fetched: [...fetched.keys()] });
};
globalThis.mixAuditFeatures = (features) => {
  writeJson("bvmapet-features.json", Object.fromEntries(features));
};

function insertBefore(source, line, extra) {
  if (source.split(line).length !== 2) throw new Error("Unexpected bvmapet bake source");
  return source.replace(line, extra + line);
}

const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (context.parentURL === bakerUrl && specifier === "@maplibre/mlt/dist/mltDecoder.js") {
      return { url: decoderUrl, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url !== bakerUrl) return nextLoad(url, context);
    let source = readFileSync(baker, "utf8");
    source = insertBefore(source, "  const fetchMs = Date.now() - jobT0;",
                          "  globalThis.mixAuditSelection(job.z, tileList, fetched);\n");
    source = insertBefore(source, "  const stitchedFeatureTotal = ",
                          "  globalThis.mixAuditFeatures(featuresByLayer);\n");
    return { format: "module", source, shortCircuit: true };
  },
});

process.argv = [process.execPath, baker, "--bbox", bbox, "--orders", "14",
  "--out", join(run, "bvmapet-bundle"), "--cache", cache,
  "--source", "https://stars.optgeo.org/bvmap/{z}/{x}/{y}", "--concurrency", "2",
  "--name", "Sapporo bvmap MVT stitching audit",
  "--attribution", "Geospatial Information Authority of Japan, optimal vector tiles (bvmap)",
  "--source-desc", "Sapporo bvmap MVT stitching audit"];
try {
  await import(bakerUrl);
} finally {
  hooks.deregister();
}
