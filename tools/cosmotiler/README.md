# The cosmotiler build of mix

Rule (hfu, 2026-12-27): use the main branch of
[yuiseki/cosmotiler](https://github.com/yuiseki/cosmotiler). Keep a patch only for what
upstream does not have, and write down the reason, the base commit and the plan to give
it back. A bake that is running is not switched.

## Where the patch is needed

Only for the world map in yozora. [yozora.patch](yozora.patch) holds:

| Part | Why upstream is not enough | Useful to others? |
|---|---|---|
| `--schema yozora` (`schemas/yozora.rs`, three property keys) | Upstream has no yozora schema. It follows [osm.csv](../../mappings/osm.csv), and a test compares the two | Only with yozora |
| `COSMOTILER_ORDER_STEP=2` | Upstream cuts every order. The world map holds orders 0, 2, 4, 6, 8, 10 only. The metadata says so in `orders` and in `levels.step`, which maplibre-gl-equaltiles reads | Yes, as an option |
| Borders on land only (`onland.rs`) | Upstream draws borders at sea too, or drops them by tag. mix cuts each line at the coast and keeps lines on lakes | Perhaps, as an option |

Everything else that mix needs is in upstream. The GeoJSON passthrough and the direct
`.equat` output were written for mix and merged on 2026-12-26
([#3](https://github.com/yuiseki/cosmotiler/pull/3),
[#4](https://github.com/yuiseki/cosmotiler/pull/4)). For the next bake from GeoJSON, such
as ETAK, use upstream main. The records in `documents/runs/` keep the commits that were
used then.

## The build in use

| | |
|---|---|
| Base | `26e830346660488520002dfed82fa856ac8916f0` |
| Patch | `yozora.patch`, the whole difference from the base |
| Binary for the bake of the planet of 2026-12-21 | macOS arm64, SHA-256 `dfd036a9e6b725cd6017828e17a57305eeb8386738804362f09de3834501d200` |

The patch also applies to upstream `616f0e395a48884b511ffff3fe96eeaa43914e5f` (2026-12-27).
Tested there before `levels.step` was added: all 9,933 tiles of the Hokkaido trial have the same content
as from the base above, and the library tests pass. The next bake starts from upstream main.

Build with the Rust of `rust-toolchain.toml` (1.100.0). An older `cargo` first in `PATH`, such as
one from Homebrew, stops with an error about `mlt-core`.

```sh
git clone https://github.com/yuiseki/cosmotiler && cd cosmotiler
git checkout COMMIT
git apply PATH_TO_MIX/tools/cosmotiler/yozora.patch
cargo build --release
YOZORA_TABLE=PATH_TO_MIX/mappings/osm.csv cargo test --release --lib yozora
```

Do not forget `COSMOTILER_ORDER_STEP=2` in the bake. Without it the file holds every order.

## Giving it back

A pull request or an issue upstream needs hfu's go. The parts go one by one.

| Part | State |
|---|---|
| Order step | Proposed on 2026-12-27 as [yuiseki/cosmotiler#15](https://github.com/yuiseki/cosmotiler/pull/15), there as the option `--order-step N` in place of the environment variable. Waits for review |
| Borders on land only | Not proposed yet |
| yozora schema | Not proposed. Later, when the schema is settled |

When a part is merged, take it out of the patch and of the table above, and use the new option
in the bake command.

The patch changes files of cosmotiler, so its licence is that of cosmotiler, Apache-2.0.
