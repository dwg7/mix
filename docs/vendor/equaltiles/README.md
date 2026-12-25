`index.js` is `build/index.js` of
[maplibre-gl-equaltiles](https://github.com/yuiseki/maplibre-gl-equaltiles)
(MIT, see LICENSE) at commit `f78f77f`. It reads `lat` and `ellipsoid`
from each bundle's `index.json`. The [published orders patch](published-orders.patch)
uses `levels.step` to select an available vector order.

To rebuild (node 22.19.0):

```sh
git clone https://github.com/yuiseki/maplibre-gl-equaltiles
cd maplibre-gl-equaltiles && git checkout f78f77f
git apply /path/to/mix/docs/vendor/equaltiles/published-orders.patch
npm ci --ignore-scripts && npm run build
```

sha256 of `index.js`:
`dcc453920edc08ab72b1a8f1131da529392097e37e520ca50e28934f5cfe53ff`

The map checks each bundle against the page cut. The default is A.
The mix map no longer opens geodetic (G) bundles; an old `lat=geodetic` link opens the authalic map.
