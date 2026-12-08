# soros-motion-kit
ライブデモ: https://k86cfc6ts5-byte.github.io/soros-motion-kit/

[English](README.md) | 日本語

小さく、依存の少ないモーションパーツ集（スモークガラスのマイクロインタラクション、ドットマトリクスのリビール、パーティクルモーフ、リフトトランジション、問題提起型の解説フィルム）。コードはすべてオリジナルで、サードパーティのコードやアセットはコピーしていません。

Web パーツ（バニラ JS、`src/`、色は CSS 変数 `--kit-accent --kit-ink` で指定）:
- `glass-dock.js` スモークガラスのドック。スプリング物理による拡大、アクティブな項目を示す gooey ブロブ（縦置き・横置き対応）
- `dot-reveal.js` 任意の画像やイラストをハーフトーンで現すリビール、`set(0..1)`
- `particle-morph.js` 球体・トーラス・デコ様式のアーチ・平面のあいだを流れる Three.js のポイントクラウド（`shapes` に図形を追加できます）
- `rift.js` 2 つのレイヤーのあいだに走る、ギザギザと光る裂け目、`set(0..1)`
デモ: `npm` を使わず、`node_modules/.bin/vite build` を実行して `dist/` を配信します。チェック: `node tools/shots.mjs shots desktop`。

フィルムキット（`film-kit/`）: 1080x1920 の問題提起型フィルム（フックとなる図、番号付きステップ、ステージタブ、チップ状のキャプション、行動喚起）。`config.js` を編集し（記載はサンプルテキストのみ。実際の事実に置き換えてください）、`node film-kit/render.mjs out 24` を実行すると無音の `out/film.mp4`（約 30 秒）が得られます。音声や音楽は後から ffmpeg で追加してください。


## インストール
`src/` をプロジェクトにコピーするか、パスを指定して import してください。`three` が必要なのは `particle-morph` だけです。

## コントリビュート
Issue やプルリクエストを歓迎します: 新しいモーフ図形、ドックのバリエーション、アクセシビリティ修正、reduced-motion への対応など。MIT ライセンス。
