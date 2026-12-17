# 8スキーマ × 15面テスト（yozora）

2026-12-15。各国スキーマの全レイヤー／主題が15面のどれかに
一意に入るか、入らないものは何かを表にした。

## 対応表（要約）

| 面 | bvmap | 昭和 | ETAK | BD TOPO | ATKIS | DBSN | Zoomstack | OpenMapTiles |
|---|---|---|---|---|---|---|---|---|
| 1 land | AdmArea | 氷雪域 | 土地利用合成 | — | — | — | land | — |
| 2 water_area | WA | WA | 海・湖沼 | 水系面 | 水域 | 水系 | sea, surfacewater | water |
| 3 landcover | TpgphArea | 露岩域 | 土地利用 | 植生・干潟 | 植生 | 植生 | woodland, greenspaces, foreshore | landcover, landuse |
| 4 settlement_area | — | — | （土地利用内） | 居住区域 | 集落 | 市街地 | urban_areas | （landuse内） |
| 5 relief_line | Cntr, TpgphLine | Cntr, TpgphLine | Relief | 地形 | 地形 | 地形要素・標高 | contours | — |
| 6 water_line | WL, RvrCL, Cstline | WL | 河川・水路 | 水系線 | 水系線 | 水系線 | waterlines | waterway |
| 7 transport_area | RdCompt, StrctArea | — | 道路面・広場 | 交通面 | 交通面 | 交通面 | sites | aeroway |
| 8 building | BldA | BldA | 建物 | 建物 | 建物 | 建物 | buildings | building |
| 9 road | RdCL, RdEdg | RdCL | 道路線 | 道路 | 道路 | 道路 | roads | transportation |
| 10 rail | RailCL, RailTrCL | — | 鉄道 | 鉄道 | 鉄道 | 鉄道 | rail | transportation |
| 11 utility_line | PwrTrnsmL | — | 電力線 | エネルギー輸送 | 供給網 | 技術網 | etl | — |
| 12 structure_line | StrctLine, WStrL, WRltLine | — | 橋・堤防 | 構造物 | 構造物 | 構造物 | — | — |
| 13 regulated_area | SpcfArea | SpcfArea | — | 規制区域 | — | 保護区域 | national_parks | park |
| 14 boundary | AdmBdry | — | （EHAK） | 行政 | 行政 | 行政界 | boundaries | boundary |
| 15 annotation | Anno | Anno | （地名登録） | 地名・住所 | 地名 | 地名 | names, airports, stations | place, poi, names, housenumber, peak |

## 入らないもの・繰り返し現れるもの

- **住所**（BD TOPO、OpenMapTiles housenumber）：15 annotation の
  分類値で吸収できる。面は増やさない。
- **サービス・施設**（BD TOPO サービス活動、DBSN 産業・
  サービス、Zoomstack sites/airports）：面のものは
  7 transport_area ではなく「施設面」だが、描画上は
  settlement_area の上に薄く乗る程度。分類値として
  4 settlement_area に寄せるか、15 annotation の点で表す。
- **生垣・植生線**（BD TOPO haie）：3 landcover の線版。
  面ではなく分類値＋ジオメトリ種別で吸収。
- **地名の面**（BD TOPO lieux nommés）：注記のアンカー面。
  15 annotation の分類値。
- **land 基底を持たない国が多い**：1 land は「無ければ
  背景色」という任意面として定義する。日本と英国と昭和だけが
  明示的に持つ。

## 判断

面は15のまま。増やす必要は出なかった。代わりに分類値を
増やす：annotation に住所・施設・地名面、landcover に
生垣（線）、settlement_area に施設面。

空き面が多い国（昭和、OpenMapTiles）は問題ではない。
面は「あるべき場所」の定義であり、全て埋まる必要はない。
むしろ空きがその国の地形図の性格を表す（日本の landcover の
弱さ、OSM の relief_line の不在）。
