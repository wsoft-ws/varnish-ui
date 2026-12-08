# varnish-ui

WSOFT の React デザインシステム。コンセプトは「美術館」。ニス(varnish)は完成した
絵画の最後に塗られる透明な保護層 — UI はそのニスのように、各サービスのコンテンツ
という「作品」の上に透明に重なり、保護し、統一感を与えますが、それ自体は目立ちません。
線で表現し(面ではなく)、モノクロームで静かに、どんなコンテンツも受け入れる
(受け入れていくぞの心持ち)土台を目指しています。

## パッケージ

- `@varnish-ui/foundation` — 生のデザイントークン(TS定数・型): カラープリミティブ(gray /
  red / orange / green / blue / indigo の13段階 OKLCH スケール)、4px基準のスペーシング、
  角丸(`none` / `round` のみ — 面ではなく線で表現するため)、タイポグラフィスケール、
  線幅・フォーカスリング、モーション(duration / easing / z-index)
- `@varnish-ui/theme` — foundation を元にしたセマンティックなテーマ。`lightTheme` /
  `darkSemanticColor` と、CSS変数(`--bg-canvas` `--fg-1` `--line-2` 等、プレフィックスなし)
  への変換ユーティリティ(`themeToCssText` / `themeToFullCssText`)
- `@varnish-ui/react` — React コンポーネント。グローバルな `.v-*` クラス(プレーンな HTML
  からも再利用可能)+ 素の CSS(CSS Modules ではない)。インタラクティブなコンポーネント
  (Button / IconButton / Link / Checkbox / Radio・RadioGroup / Switch / Select /
  Input / Textarea / Tabs / Dialog / Tooltip / Tag)は
  [react-aria-components](https://react-spectrum.adobe.com/react-aria/) をベースに実装し、
  フォーカストラップ・キーボード操作・ホバー/フォーカス状態などのアクセシビリティを委譲
  (Toast は react-aria-components 側がまだ `UNSTABLE_` な実験的APIのため対象外)。
  Container / Grid / Stack / Divider、Heading / Text / Prose / Caption、Card / Badge /
  Icon、ToastRegion は自前実装。

## セットアップ

```sh
pnpm install
```

## コマンド

```sh
pnpm build            # 全パッケージをビルド
pnpm typecheck         # 全パッケージの型チェック
pnpm storybook         # @varnish-ui/react の Storybook を起動 (http://localhost:6006)
pnpm build-storybook   # Storybook の静的ビルド
```

## 構成

```
packages/
  foundation/   # カラープリミティブ・スペーシング・角丸・タイポグラフィ・線・モーションの定数と型
  theme/        # foundation を使ったセマンティックテーマ(light/dark) + CSS変数生成
  react/        # React コンポーネント + グローバルCSS + Storybook
    src/styles/   # fonts.css, reboot.css(要素デフォルト), components.css(.v-* クラス)
    src/components/<layout|typography|buttons|display|forms|navigation|overlay>/
```

## テーマの使い方

コンポーネントの CSS はすべて `var(--bg-canvas)` `var(--fg-1)` のようなセマンティックな
CSS カスタムプロパティだけを参照します。トークン(基本色パレット `--gray-536` `--indigo-700` 等、
ライト/ダークのセマンティックカラー、文字・余白・線・モーション)は `@varnish-ui/react/styles.css`
に含まれているので、このファイルを1つ読み込むだけで使えます:

```tsx
import "@varnish-ui/react/styles.css";
```

トークンだけが必要な場合は `@varnish-ui/theme/tokens.css` を読み込みます。独自テーマを使う場合は、
`@varnish-ui/theme` の `themeToFullCssText(theme, darkColor)` で同じ形式の CSS を生成して上書きできます。

ダークテーマへの切り替えは、任意の祖先要素に `data-theme="dark"` を付けるだけです。
OS の「視差効果を減らす」(`prefers-reduced-motion: reduce`)が有効なときは、
`--duration-*` がすべて `0ms` になり、トランジションとアニメーションが止まります。

アイコン(`<Icon name="arrow-right" />`)は `lucide-react` を依存パッケージとして
バンドルしています。追加のスクリプトタグは不要です。

Inter / Noto Sans JP のフォント定義(`@font-face` + `unicode-range`)は Google Fonts の
CSS をあらかじめ取得してパッケージに直接埋め込んでおり、`@import` は使っていません
(往復が1回減ります)。さらに読み込みを早めたい場合は、利用側の HTML に
`<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` を追加してください。

## デザイン原則

- **線で表現する**: 1px がコア素材。カード・入力欄・セカンダリボタン・ダイアログ・
  トースト・ツールチップはすべて線(境界線)で定義され、ドロップシャドウは使いません。
- **角丸は原則なし**: `radius: none`(ラジオ/スイッチなど本質的に丸いもの以外)。
- **状態**: hover / active / focus-visible(フォーカスリング) / disabled(破線+
  グレー文字、不透明度は使わない)をすべてのインタラクティブ要素で定義。
- **アクセシビリティ**: DADS(デジタル庁デザインシステム)の配色ガイダンスおよび
  JIS X 8341-3:2016 / WCAG 2.2 AA に準拠。テキストは常に 4.5:1 以上、非テキスト
  (枠線・フォーカスリング)は 3:1 以上。
