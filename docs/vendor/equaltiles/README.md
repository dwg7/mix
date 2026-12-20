`index.js` is `build/index.js` of
[maplibre-gl-equaltiles](https://github.com/yuiseki/maplibre-gl-equaltiles)
(MIT, see LICENSE) at commit `f78f77f`. It reads `lat` and `ellipsoid`
from each bundle's `index.json`.

To rebuild (node 22.19.0):

```sh
git clone https://github.com/yuiseki/maplibre-gl-equaltiles
cd maplibre-gl-equaltiles && git checkout f78f77f
npm ci --ignore-scripts && npm run build
```

sha256 of `index.js`:
`0a88bd7087e936235c5f1976c525dde265ce9cdf971503c7bfb998abb0ef283e`

The site still draws geodetic (G) bundles only: `map.html` refuses
others, so that G and A are not mixed.
