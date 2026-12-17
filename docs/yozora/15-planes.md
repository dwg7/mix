# 15面の概念（yozora）

2026-12-15。意味役割は「分類」ではなく「描画の上下関係」、
すなわち面（plane）の積み重ねとして定義する。

## なぜ上下関係がキーか

地図を読む認知は、地と図の分離である。下の面は「地」として
背景化し、上の面は「図」として浮き上がる。描画順序は
単なる実装都合ではなく、読み手に「何が背景で、何が主題か」を
教える装置である。上下関係を固定すれば、国が変わっても
読み方は変わらない。

原則は三つ。

1. **物理的な重なりに従う**。水は陸を切り、道路は被覆の上に
   乗り、建物は地面に立つ。現実の上下がそのまま描画順になる。
2. **制度は物理の上、文字の下**。行政界や規制区域は地形の
   実体ではないので物理層の上に薄く重ねるが、注記よりは下。
3. **文字は最上**。注記は地図そのものではなく、地図への
   書き込みである。

例外は立体交差（橋・トンネル）で、これは面の順序ではなく
地物ごとの level 属性で扱う。

## 15面（下から上）

1. land — 陸地基底
2. water_area — 水域
3. landcover — 土地被覆（干潟・緑地を含む）
4. settlement_area — 市街地・集落面
5. relief_line — 等高線・地形線
6. water_line — 水系線・水涯線・海岸線
7. transport_area — 道路面・広場・滑走路
8. building — 建物
9. road — 道路中心線（重要度付き）
10. rail — 鉄道
11. utility_line — 送電線等
12. structure_line — 構造物線（橋・堤防等）
13. regulated_area — 規制・保護区域（制度の面）
14. boundary — 行政界（制度の線）
15. annotation — 注記・記号・地名・施設

## OSM系統（OpenMapTiles 15レイヤー）でのテスト

OpenMapTiles は aeroway, boundary, building, housenumber,
landcover, landuse, mountain_peak, park, place, poi,
transportation, transportation_name, water, water_name,
waterway の15レイヤー。

- aeroway → 7 transport_area
- boundary → 14 boundary
- building → 8 building
- housenumber, mountain_peak, place, poi,
  transportation_name, water_name → 15 annotation
- landcover, landuse → 3 landcover（市街地系は 4 へ）
- park → 13 regulated_area
- transportation → 9 road と 10 rail に分割
- water → 2 water_area、waterway → 6 water_line

収まる。ただし OSM 系統に無い面が三つある：
5 relief_line（等高線は別タイルセット）、11 utility_line、
12 structure_line。逆に OSM 系統が細かいのは annotation で、
15面では分類値として吸収する。

## テストの進め方

各国スキーマについて「全レイヤーが15面のどれかに一意に
入るか、入らないものは何か」を表にする。入らないものが
繰り返し現れたら、面を増やすか分類値を増やすかを判断する。
対象：日本 bvmap、昭和、ETAK、BD TOPO、ATKIS、DBSN、
OS Zoomstack、OpenMapTiles。

## 地面の一体化（2026-12-15 Fujimura 提起）

land / water_area / landcover / settlement_area は一体化すべきか。

結論：一体化する。この四つは「地面の分割」であり、本来は
互いに排他的に地表を覆う一枚の面である。認知の上でも、
読み手は「地面が何でできているか」を一つの地として読む。
塗り重ねの上下関係は、データの重なり（市街地の上に緑地、
水域の上に干潟など）を解くための面内の副順序として残す。

settlement_area と building の関係は微妙だが、こちらは
分けたままにする。settlement は地面の分類（市街地という
地の性質）、building は地面の上に立つ物（図）である。
濃度を下げると building が溶けて settlement が残るのは、
図が地に還る過程として説明できる。一体化するとこの
溶け方の設計ができなくなる。

改訂後の面は12：

1. ground — 地面（分類：land / water / landcover / settlement、
   面内副順序あり）
2. relief_line
3. water_line
4. transport_area
5. building
6. road
7. rail
8. utility_line
9. structure_line
10. regulated_area
11. boundary
12. annotation
