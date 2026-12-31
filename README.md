# おもしろ新年挨拶メーカー

名前を入れるだけで、おもしろおかしい新年の挨拶が完成するサイトです。
完成した挨拶はそのまま X（Twitter）にツイートできます。

- 公開URL: <https://new-year.supurazako.com/>
- 本体: [`public/index.html`](public/index.html)（単一HTML・CSSなし・依存なし）

## 使い方

1. 「あなたは新年を迎えましたか？」に答える
2. 名前を入力する
3. 挨拶がランダムに生成されるので、そのままツイートする

## 仕組み

- 本文は「書き出し × ネタ × 結び」の組み合わせで生成
- 「もう一度つくる」で同じ名前のまま作り直し（直前と同じ文面は避ける）
- 特定の名前（`スプラザコ`、`鏡餅`、`サンタ`、`北海道情報大学` など）には特別なネタあり

## 公開

`public/` を Cloudflare Workers の静的アセットとして配信しています。
設定ファイルは `cloudflare.config.ts`（Worker名・カスタムドメイン）と `wrangler.config.ts`（アセットディレクトリ）です。

```sh
npm install
npm run deploy
```
