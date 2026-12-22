# kamakura_crossing_wasm

江ノ電・鎌倉高校前1号踏切の夕景を、**WebGL も WebGPU も使わずに**歩ける WASM 版です（作業中）。
坂の上から踏切の手前まで歩けます。江ノ電は 75 秒ごとに左右交互に通過し、警報機の点滅・遮断桿・矢印灯が時刻表どおりに動きます。

**デモ: https://yomei-o.github.io/kamakura_crossing_wasm/** ・ [計測表示つき](https://yomei-o.github.io/kamakura_crossing_wasm/?perf=1)

操作: クリックで開始、`WASD` で歩く、マウスで見回す、`Shift` で速く、`R` で最初の位置、`P` で計測表示、`F` で全画面、`G` で画質優先／速度優先。

- **画質優先**（既定。`G`、画面下のボタンで切り替え、選んだモードは次回も保持）: 止まっているときは画面の画素どおり（高精細ディスプレイでは最大 2 倍）に描き、歩いたり見回したりしている間だけ速度優先の解像度に下げます。
- **速度優先**（`G` か `?quality=0`）: 1 フレーム約 30 ms に収まるよう解像度を自動で下げます。

- シーン（坂道・踏切・警報機・架線・電柱・家・植栽・江ノ電・江の島）は、three.js 版のシーンのコード（`scene/`）がブラウザ上でそのまま組み立てます。three.js はジオメトリとキャンバスを作るだけで、描画には使いません。
- 描画は C++ のソフトウェアラスタライザ（`src/`、[tokyo_platform_wasm](https://github.com/yomei-o/tokyo_platform_wasm) の描画核がベース）です。
  - 空は大気の散乱（レイリー＋ミー＋オゾン）を前もって計算し、雲だけを Poly Haven の空から重ねています（`bake/sky.mjs`、`node sky.mjs <HDR名>` で元の空）。
  - 間接光（GI）は CPU のパストレーサ（`tools/gibake.cpp`）で前もって焼いたプローブ（`docs/gi.bin`）から求めます。
  - 太陽は影マップで計算し、電車と遮断桿の影は毎フレーム描き直します。
  - ピクセルごとに太陽の鏡面反射（GGX）を計算します。
  - 環境遮蔽（AO）は画面空間の GTAO です。半分の解像度で毎フレーム向きを変えて求め、奥行きを見ながら拡大して間接光から引きます（[three-gtvbao](https://github.com/norio/three-gtvbao) と同じ考え方）。
  - 海は波・フレネル反射・太陽の光の道をピクセルごとに計算します。
  - 潮霞の大気、自動露出（空より地面を優先して測光）、ブルーム、シャープ（CAS）、光芒、AgX のトーンカーブ、樽型歪み、フィルムグレインを再現しています。
- マルチスレッドで描きます（`sw.js` で cross-origin isolation にします）。使えない環境では 1 スレッド版で動きます。描画の解像度は自動で変わります。
- URL オプション: `?perf=1`、`?scale=0.5`（解像度を固定）、`?st`（1 スレッド版）、`?time=8`（開始時刻）、`?gis=0.6`（GI の強さ）、`?ao=0`（AO を切る、`?aor=0.9` で半径 m）、`?sharpen=0`（シャープを切る）、`?view=crossing`、`?tod=day`（昼。画面下のボタンか <kbd>T</kbd> で切り替え）。
- 昼と夕方: 空ごとに太陽の向きと強さを `sky.bin` の末尾に入れています（`bake/sky.mjs`、昼は `SUN=0.35,0.78,-0.52 node sky.mjs atmos ../docs/sky_day.bin`）。GI は `build/gi.sh` が両方を焼きます（`gi.bin` / `gi_day.bin`）。

## three.js 版との違い

法線マップ・ラフネスマップはまだありません。拡散光は頂点ごとです。風化（汚れ・雨だれ・苔・錆・塩・すり減り）は、各マテリアルの `userData.weather` をもとにピクセルごとに描きます（`KC_NOWEATHER=1` で切る）。

## 中身

| | |
|---|---|
| `scene/` | three.js 版のシーンのコード（WASM 版では拡散テクスチャだけを読むように変更） |
| `bake/` | シーンの組み立て（`scene.js`）と書き出し（`export.js`）、Node での書き出し、空（`sky.mjs`）、ページ用ビルド |
| `web/` | ページの入口（`main.js`） |
| `src/` | C++ レンダラと WASM の API |
| `tools/` | `gibake.cpp`（GI プローブを焼く）、`shot.cpp`（ネイティブで PNG を描く確認用） |
| `docs/` | GitHub Pages |

## ビルド

```sh
sh build/web.sh       # docs/ を作る（空、テクスチャ、app.js、kc{,_mt}.wasm）
sh build/gi.sh        # docs/gi.bin（シーンを書き出して CPU で GI を焼く、数分）
sh build/native.sh    # 確認用の build/native/{shot,gibake}.exe（MSVC）
build/native/shot.exe .cache/scene.bin docs out.png   # KC_AO=0 で AO なし、KC_AODEBUG=1 で AO だけ
(cd bake && node check.mjs)   # WebGL/WebGPU を切った Chrome で docs/ を開いてスクリーンショット
```

Mac でも動きます（ネイティブは clang、emsdk は `~/.local/opt/emsdk` か `EMSDK=`、Chrome は `CHROME=`）。

どのスクリプトも `build/lowpri.sh` を読み込み、優先度「低」・1 コアで動きます（`CORES`・`PRIORITY` で変更）。

素材: テクスチャと空は [Poly Haven](https://polyhaven.com/)（CC0）です。
国道134号を走る車は ["FREE // Honda E (Detailed Interior) 2021"](https://sketchfab.com/3d-models/free-honda-e-detailed-interior-2021-814cf3f8cfd64594b1c4f96e873c3cef) by [Alex Murias](https://sketchfab.com/Xlay3D)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）を元にしています。
変更点: 外装だけを残し、ロゴを外し、三角形を約 1.4 万個まで減らして量子化しました（`tools/car_convert.mjs` → `scene/models/honda_e.js`）。
