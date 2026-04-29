# school-closure-map 設計書

## ディレクトリ構成

```
school-closure-map/
├── PROMPT.md
├── README.md
├── CONVERSATION.md
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── .gitignore
├── doc/
│   └── design.md          # 本ファイル
└── src/
    ├── index.html          # メインアプリ（Canvas描画）
    ├── data.js             # 都道府県データ・推計ロジック
    ├── summary.html        # 補助確認用テーブル
    └── narration-script.json
```

## 使用ライブラリ

| ライブラリ | バージョン | 用途 |
|-----------|----------|------|
| Canvas 2D API | ブラウザ標準 | 地図・光点・パーティクル描画 |
| nginx:alpine | Docker Hub | 静的ファイル配信 |

外部CDN・npmパッケージは不使用（オフライン動作可）。

## データ

| データ | 区分 | 出典（参考） |
|--------|------|------------|
| 都道府県別学校数(2023) | サンプルデータ(参考値) | MEXT 学校基本調査 R5 |
| 都道府県別児童生徒数(2023) | サンプルデータ(参考値) | MEXT 学校基本調査 R5 |
| 年少人口減少率(2020→2050) | 推計 | 国立社会保障・人口問題研究所 R5 推計 |

⚠ **サンプルデータ**: 実際の数値は公式データを参照すること。閉校は断定せず「条件付き推計」として扱う。

## コンテナレベルのデータフロー

```mermaid
graph LR
    Browser -->|HTTP GET| nginx[nginx:alpine<br>port 8887]
    nginx -->|静的配信| index.html
    nginx -->|静的配信| data.js
    index.html -->|script src| data.js
    data.js -->|generateYearlyData| index.html
```

## モジュールレベルのデータフロー

```mermaid
graph TD
    PREFECTURES[都道府県座標<br>47件] --> generateYearlyData
    BASE_DATA[基準データ<br>学校数・生徒数] --> generateYearlyData
    YOUTH_DECLINE_RATE_2050[年少人口<br>減少率] --> generateYearlyData
    generateYearlyData -->|yearCache[year]| AnimLoop[アニメーションループ]
    AnimLoop -->|drawFrame| Canvas[Canvas 2D描画]
    AnimLoop -->|updateHUD| HUD[HUD DOM更新]
    AnimLoop -->|updateRanking| Ranking[ランキングDOM更新]
    AnimLoop -->|spawnParticles| Particles[パーティクル・パルスリング]
```

## 演出フェーズ

| フェーズ | 時間 | 内容 |
|---------|------|------|
| intro | 0-3s | 未来マップ先出し → カウントダウン → IMPACT |
| map | 3-30s | タイムラプス 2025→2050、HUD・ランキング更新 |
| cta | 30-33s | CTA オーバーレイ |

## カラーパレット

| リスクレベル | 色 | 閾値 |
|------------|-----|------|
| 安全 | 青白 #B4E6FF | riskScore < 0.15 |
| 注意 | 黄 #FFDC50 | 0.15–0.30 |
| 危険 | オレンジ #FF7814 | 0.30–0.50 |
| 危機 | 赤 #FF1E1E | > 0.50 |
