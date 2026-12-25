# 勇者の冒険（React TS RPG）

ターミナルで動くRPGとして作ったゲームを、React と TypeScript でブラウザ版に作り直したターン制バトルゲームです。

**▶ 遊ぶ：https://kyo-0412.github.io/react-ts-rpg/**

## 遊び方

- 「たたかう」「ファイア」「ケアル」から行動を選ぶと、勇者の行動のあとに敵が反撃して1ターン進みます
- 敵を全員倒すと勝利、勇者のHPが0になると全滅です
- 「もう一度遊ぶ」で最初からやり直せます

## 使った技術

| 分類 | 技術 |
| --- | --- |
| 言語 | TypeScript |
| UI | React |
| ビルド | Vite |
| スタイル | Tailwind CSS |
| テスト | Vitest |
| 公開 | GitHub Pages / GitHub Actions |

## 工夫したところ

### ゲームのロジックと画面を分けた
戦闘の計算は React を使わない関数として `src/game/` にまとめ、画面は `src/components/` の部品が担当する形にしました。ロジックをブラウザなしでテストでき、ターミナル版のコードもほぼそのまま移植できました。

### 元のデータを書き換えない
行動のたびに、元のキャラクターを書き換えずに新しいオブジェクトを返すようにしました。React が状態の変化を正しく検知でき、テストでも「元のデータが変わっていないこと」を確かめています。

### 状態の更新を useReducer にまとめた
勇者と敵は必ず一緒に変わるため、`useReducer` で1つの状態として管理しました。画面側は「何が起きたか」を伝えるだけになり、状態の変え方は `gameReducer` に集まっています。

### スマホとPCの両方に対応した
Tailwind CSS でスマホの並び方を先に作り、幅768px以上では `md:` でPC向けの並び方に切り替えています。

### テストと自動公開
`performSkill`・`enemyTurn`・`parseEnemies`・`gameReducer` のテストを Vitest で書きました。敵のランダムな行動は、テストの間だけ固定しています。main にマージすると、GitHub Actions がテストとビルドを行い、通った場合だけ GitHub Pages に公開されます。

## ディレクトリ構成

```
src/
├── App.tsx              画面全体の並びと状態の管理
├── components/          画面の部品（ステータス、敵のカード、コマンド、ログなど）
├── game/                ゲームのロジック（React を使わない）
│   ├── battle.ts        1回の行動と、敵のターン
│   ├── gameReducer.ts   アクションを受けて新しい状態を返す
│   ├── characters.ts    キャラクターを作る
│   ├── enemies.ts       敵データのチェック
│   ├── skills.ts        技のデータ
│   └── types.ts         型の定義
└── data/
    └── enemies.json     敵のステータス
```

## 開発の進め方

- 機能ごとに issue を立て、ブランチを切って作業し、プルリクエストでマージしました
- コミットメッセージは `feat:` `fix:` `refactor:` `style:` `test:` などの種類を付けて書いています

## 手元で動かす

```bash
npm install
npm run dev      # 開発用サーバーを起動
npm test         # テストを実行
npm run build    # 公開用にビルド
```